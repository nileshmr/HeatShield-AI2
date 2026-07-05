import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Thermometer, Droplets, Wind, AlertTriangle,
  Zap, ArrowUpRight, Loader,
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, BarChart, Bar, Cell,
} from 'recharts';
import StatCard from '../components/ui/StatCard';
import SectionCard from '../components/ui/SectionCard';
import Badge from '../components/ui/Badge';
import weatherApi from '../services/weatherApi';
import { useSearch } from '../contexts/SearchContext';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-white/10 px-4 py-3 text-xs shadow-2xl"
      style={{ background: 'rgba(6,12,28,0.97)', backdropFilter: 'blur(24px)' }}>
      <p className="text-slate-500 mb-2 font-semibold uppercase tracking-wider" style={{ fontSize: 10 }}>{label}</p>
      {payload.map((p: any) => (
        <div key={p.name} className="flex items-center justify-between gap-6 mb-0.5">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full" style={{ background: p.stroke ?? p.fill }} />
            <span className="text-slate-400">{p.name}</span>
          </div>
          <span className="font-bold text-white">{p.value}°C</span>
        </div>
      ))}
    </div>
  );
};

const BarTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-white/10 px-3 py-2 text-xs shadow-2xl" style={{ background: 'rgba(6,12,28,0.97)', backdropFilter: 'blur(24px)' }}>
      <p className="text-slate-500 mb-1">{label}</p>
      <p className="font-bold text-orange-400">{payload[0].value}°C</p>
    </div>
  );
};

function Ticker({ alerts }: { alerts: any[] }) {
  const tickerItems = alerts.slice(0, 4).map(alert => 
    `${alert.city} ${alert.temperature}°C · ${alert.severity.toUpperCase()}`
  );
  
  const allItems = [...tickerItems, 'Real-time weather data • Global heat monitoring'];

  return (
    <div className="overflow-hidden relative h-7 flex items-center">
      <motion.div
        className="flex items-center gap-8 whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, duration: 28, ease: 'linear' }}
      >
        {[...allItems, ...allItems].map((item, i) => (
          <span key={i} className="text-[11px] font-medium text-slate-400 flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-orange-500 flex-shrink-0" />
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function Dashboard() {
  const [temperatureTimeline, setTemperatureTimeline] = useState<any[]>([]);
  const [heatIndexData, setHeatIndexData] = useState<any[]>([]);
  const [alerts, setAlerts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [globalMaxTemp, setGlobalMaxTemp] = useState(0);
  const [activeCritical, setActiveCritical] = useState(0);
  const { selectedLocation, lastSearchQuery } = useSearch();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Fetch all alerts
        const alertsData = await weatherApi.getAlerts();
        setAlerts(alertsData);
        
        // Calculate stats
        if (alertsData.length > 0) {
          const maxTemp = Math.max(...alertsData.map(a => a.temperature));
          setGlobalMaxTemp(maxTemp);
          setActiveCritical(alertsData.filter(a => a.severity === 'critical').length);
        }

        // Fetch temperature timeline for the selected search location or default view
        const timeline = await weatherApi.getTemperatureTimeline(
          selectedLocation?.lat,
          selectedLocation?.lon,
        );
        setTemperatureTimeline(timeline);

        // Fetch heat index for the selected search location or default view
        const heatIndex = await weatherApi.getHeatIndex(
          selectedLocation?.lat,
          selectedLocation?.lon,
        );
        setHeatIndexData(heatIndex);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    
    // Refresh data every 5 minutes
    const interval = setInterval(fetchData, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, [selectedLocation]);

  const barColors = heatIndexData.map(d => {
    if (d.value >= 45) return '#ef4444';
    if (d.value >= 40) return '#f97316';
    return '#f59e0b';
  });

  const avgTemp = temperatureTimeline.length > 0 
    ? (temperatureTimeline.reduce((sum: number, item: any) => sum + item.temp, 0) / temperatureTimeline.length).toFixed(1)
    : '--';

  const searchLocationLabel = selectedLocation ? `${selectedLocation.city}, ${selectedLocation.country}` : null;
  const searchLocationWeather = selectedLocation ? selectedLocation : null;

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
    <div className="p-4 lg:p-6 space-y-5">

      {/* Live ticker */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="rounded-xl border border-orange-500/15 overflow-hidden"
        style={{ background: 'linear-gradient(90deg, rgba(249,115,22,0.06), rgba(239,68,68,0.04))' }}
      >
        <div className="flex items-center gap-0">
          <div className="flex items-center gap-2 px-4 py-1.5 border-r border-orange-500/20 flex-shrink-0"
            style={{ background: 'rgba(249,115,22,0.12)' }}>
            <motion.div className="w-1.5 h-1.5 bg-orange-400 rounded-full" animate={{ opacity: [1, 0.3, 1] }} transition={{ repeat: Infinity, duration: 1.5 }} />
            <span className="text-[10px] font-bold text-orange-400 tracking-wider uppercase">Live</span>
          </div>
          <div className="flex-1 px-4 min-w-0">
            <Ticker alerts={alerts} />
          </div>
        </div>
      </motion.div>

      {searchLocationWeather && (
        <SectionCard
          title="Search Result"
          subtitle={`Live weather for ${searchLocationLabel}`}
          delay={0.1}
          accentColor="#38bdf8"
          headerRight={
            <div className="text-right text-[11px] text-slate-500">
              Search query: {lastSearchQuery}
            </div>
          }
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <div className="text-[11px] text-slate-500">Temperature</div>
              <div className="text-3xl font-bold text-white">{searchLocationWeather.temperature}°C</div>
              <div className="text-[11px] text-slate-400 mt-1">Feels like {searchLocationWeather.feels_like}°C</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-500">Conditions</div>
              <div className="text-[13px] text-slate-200 font-medium mt-1">{searchLocationWeather.description}</div>
              <div className="text-[11px] text-slate-400 mt-1">Humidity {searchLocationWeather.humidity}%</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-500">Wind Speed</div>
              <div className="text-[13px] text-slate-200 font-medium mt-1">{searchLocationWeather.wind_speed} m/s</div>
              <div className="text-[11px] text-slate-400 mt-1">Severity: {searchLocationWeather.severity}</div>
            </div>
          </div>
        </SectionCard>
      )}

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Global Heat Index" value={Math.round(globalMaxTemp).toString()} unit="°C" change={8.3} trend="up" icon={<Thermometer size={17} />} color="orange" delay={0} description="Hottest location" sparkline={[38,40,42,44,43,46,Math.round(globalMaxTemp)]} />
        <StatCard label="Active Alerts" value={alerts.length.toString()} change={activeCritical} trend="up" icon={<AlertTriangle size={17} />} color="red" delay={0.05} description={`${activeCritical} critical`} sparkline={[8,10,12,15,18,20,alerts.length]} />
        <StatCard label="Avg Temperature" value={avgTemp} unit="°C" change={1.2} trend="up" icon={<Wind size={17} />} color="blue" delay={0.1} description="Monthly average" sparkline={[20,22,25,27,28,30,parseFloat(avgTemp)]} />
        <StatCard label="Data Status" value="LIVE" unit="%" change={100} trend="up" icon={<Zap size={17} />} color="green" delay={0.15} description="Real-time streaming" sparkline={[100,100,100,100,100,100,100]} />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Area chart */}
        <SectionCard
          title="Annual Temperature Trend"
          subtitle="Temperature, feels-like & humidity — Real-time data"
          className="xl:col-span-2"
          delay={0.2}
          headerRight={
            <div className="flex items-center gap-2">
              <Badge label="LIVE" color="green" pulse />
              <button className="text-[11px] text-slate-500 hover:text-slate-300 transition-colors">Export</button>
            </div>
          }
        >
          <ResponsiveContainer width="100%" height={230}>
            <AreaChart data={temperatureTimeline} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="g-temp"  x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#f97316" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#f97316" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="g-feels" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#ef4444" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="g-humid" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#3b82f6" stopOpacity={0.18} />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.08)', strokeWidth: 1 }} />
              <Area type="monotone" dataKey="temp"     name="Temperature" stroke="#f97316" strokeWidth={2.5} fill="url(#g-temp)"  dot={false} activeDot={{ r: 5, fill: '#f97316', strokeWidth: 0 }} />
              <Area type="monotone" dataKey="feels"    name="Feels Like"  stroke="#ef4444" strokeWidth={1.5} fill="url(#g-feels)" dot={false} strokeDasharray="5 3" activeDot={{ r: 4, fill: '#ef4444', strokeWidth: 0 }} />
              <Area type="monotone" dataKey="humidity" name="Humidity"    stroke="#3b82f6" strokeWidth={1.5} fill="url(#g-humid)" dot={false} activeDot={{ r: 4, fill: '#3b82f6', strokeWidth: 0 }} />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex items-center gap-5 mt-2 pt-3 border-t border-white/[0.05]">
            {[{ label: 'Temperature', color: '#f97316' }, { label: 'Feels Like', color: '#ef4444' }, { label: 'Humidity', color: '#3b82f6' }].map(l => (
              <div key={l.label} className="flex items-center gap-1.5">
                <div className="w-4 h-0.5 rounded-full" style={{ background: l.color }} />
                <span className="text-[11px] text-slate-500">{l.label}</span>
              </div>
            ))}
            <div className="ml-auto text-[11px] text-slate-600">Peak: <span className="text-orange-400 font-semibold">{Math.round(globalMaxTemp)}°C</span></div>
          </div>
        </SectionCard>

        {/* Bar chart */}
        <SectionCard title="Today's Heat Index" subtitle="Hourly °C variation" delay={0.25} accentColor="#f97316">
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={heatIndexData} barCategoryGap="28%" margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="hour" tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} domain={[20, 52]} />
              <Tooltip cursor={{ fill: 'rgba(255,255,255,0.03)', radius: 4 }} content={<BarTooltip />} />
              <Bar dataKey="value" radius={[5, 5, 0, 0]}>
                {heatIndexData.map((_, i) => (
                  <Cell key={i} fill={barColors[i]} opacity={0.85} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-2 pt-3 border-t border-white/[0.05]">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[11px] text-slate-500">Peak today</div>
                <div className="text-[15px] font-bold text-orange-400 font-display">{Math.round(Math.max(...heatIndexData.map(h => h.value)))}°C <span className="text-[11px] text-slate-500 font-normal">max</span></div>
              </div>
              <div className="text-right">
                <div className="text-[11px] text-slate-500">Night low</div>
                <div className="text-[15px] font-bold text-blue-400 font-display">{Math.round(Math.min(...heatIndexData.map(h => h.value)))}°C <span className="text-[11px] text-slate-500 font-normal">min</span></div>
              </div>
            </div>
          </div>
        </SectionCard>
      </div>

      {/* Risk + Alerts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
        {/* Regional risk bars */}
        <SectionCard title="Top Heat Alerts by Severity" subtitle="Real-time temperature data" delay={0.3} className="xl:col-span-2"
          headerRight={<Badge label="LIVE DATA" color="red" pulse />}>
          <div className="space-y-3">
            {alerts.slice(0, 6).map((alert, i) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + i * 0.05 }}
                className="flex items-center gap-3 group"
              >
                <span className="text-[12px] text-slate-500 w-36 shrink-0 group-hover:text-slate-300 transition-colors">{alert.city}, {alert.country}</span>
                <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min((alert.temperature / 55) * 100, 100)}%` }}
                    transition={{ delay: 0.5 + i * 0.05, duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
                    className="h-full rounded-full"
                    style={{
                      background: alert.temperature > 45
                        ? 'linear-gradient(90deg, #b91c1c, #ef4444)'
                        : alert.temperature > 40
                        ? 'linear-gradient(90deg, #c2410c, #f97316)'
                        : 'linear-gradient(90deg, #b45309, #f59e0b)',
                    }}
                  />
                </div>
                <span className="text-[13px] font-bold text-white w-12 text-right tabular-nums">{alert.temperature}°C</span>
                <Badge
                  label={alert.severity.toUpperCase()}
                  color={alert.severity === 'critical' ? 'red' : alert.severity === 'high' ? 'orange' : alert.severity === 'medium' ? 'yellow' : 'green'}
                  size="sm"
                  dot={false}
                />
              </motion.div>
            ))}
          </div>
        </SectionCard>

        {/* Live alerts */}
        <SectionCard title="Latest Alerts" subtitle="Most recent events" delay={0.35}
          accentColor="#ef4444"
          headerRight={<Badge label={`${alerts.length} TOTAL`} color="red" pulse />}
        >
          <div className="space-y-2.5">
            {alerts.slice(0, 4).map((alert, i) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.06 }}
                whileHover={{ x: 3 }}
                className="flex items-center gap-3 p-3 rounded-xl cursor-default transition-all duration-200 group"
                style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.05)' }}
              >
                <motion.div
                  className={`w-2 h-2 rounded-full flex-shrink-0 ${alert.severity === 'critical' ? 'bg-red-500' : alert.severity === 'high' ? 'bg-orange-400' : 'bg-yellow-400'}`}
                  animate={alert.severity === 'critical' ? { scale: [1, 1.4, 1], opacity: [1, 0.5, 1] } : {}}
                  transition={{ repeat: Infinity, duration: 1.8 }}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-medium text-white truncate">{alert.city}, {alert.country}</p>
                  <p className="text-[10px] text-slate-600">{alert.timestamp}</p>
                </div>
                <span className={`text-[14px] font-bold flex-shrink-0 ${alert.severity === 'critical' ? 'text-red-400' : alert.severity === 'high' ? 'text-orange-400' : 'text-yellow-400'}`}>
                  {alert.temperature}°
                </span>
              </motion.div>
            ))}
          </div>
          <button className="w-full mt-3 py-2 rounded-xl text-[12px] text-slate-500 hover:text-slate-300 border border-white/[0.06] hover:border-white/[0.12] transition-all flex items-center justify-center gap-1.5">
            View all {alerts.length} alerts <ArrowUpRight size={12} />
          </button>
        </SectionCard>
      </div>

      {/* Bottom KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Critical Alerts',     value: activeCritical.toString(),    icon: <AlertTriangle size={17} />,   color: 'red'    as const, desc: 'Extreme heat',    sparkline: [1,2,3,3,4,4,activeCritical] },
          { label: 'High Alerts', value: alerts.filter(a => a.severity === 'high').length.toString(),  icon: <Thermometer size={17} />,    color: 'orange'   as const, desc: 'Heat warnings',        sparkline: [3,4,5,6,6,7,alerts.filter(a => a.severity === 'high').length] },
          { label: 'Hottest City Today',     value: `${Math.round(globalMaxTemp)}°C`,   icon: <Thermometer size={17} />, color: 'orange' as const, desc: alerts.length > 0 ? `${alerts[0].city}` : 'N/A',            sparkline: [44,46,47,49,50,51,Math.round(globalMaxTemp)] },
          { label: 'Avg Humidity',       value: (temperatureTimeline.length > 0 ? Math.round(temperatureTimeline.reduce((sum: number, item: any) => sum + item.humidity, 0) / temperatureTimeline.length) : 0).toString() + '%',   icon: <Droplets size={17} />,    color: 'blue'   as const, desc: 'Current avg',      sparkline: [40,45,50,55,58,61,65] },
        ].map((card, i) => (
          <StatCard key={card.label} {...card} delay={0.4 + i * 0.05} trend="up" change={i === 2 ? undefined : 12} />
        ))}
      </div>

      {/* World activity strip */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        className="rounded-2xl p-5 border border-white/[0.07]"
        style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.05), rgba(59,130,246,0.03))' }}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-display font-semibold text-white text-[15px]">Global Activity Pulse</h3>
            <p className="text-[11px] text-slate-500 mt-0.5">Live data from {alerts.length} monitored locations</p>
          </div>
          <Badge label="STREAMING" color="green" pulse />
        </div>
        <div className="flex items-end gap-0.5 h-12">
          {Array.from({ length: 48 }).map((_, i) => {
            const h = 30 + Math.sin(i * 0.4) * 20 + Math.random() * 25;
            const isRecent = i >= 44;
            return (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: 0.55 + i * 0.01, duration: 0.4, ease: 'easeOut' }}
                className="flex-1 rounded-t-sm"
                style={{ background: isRecent ? '#10b981' : 'rgba(16,185,129,0.25)' }}
              />
            );
          })}
        </div>
        <div className="flex items-center justify-between mt-3 text-[10px] text-slate-600">
          <span>48h ago</span>
          <div className="flex items-center gap-3">
            {[{ color: '#10b981', label: 'Current' }, { color: 'rgba(16,185,129,0.3)', label: 'Historical' }].map(x => (
              <div key={x.label} className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-sm" style={{ background: x.color }} />
                <span>{x.label}</span>
              </div>
            ))}
          </div>
          <span>Now</span>
        </div>
      </motion.div>
    </div>
  );
}
