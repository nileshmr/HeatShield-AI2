import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Filter, Layers, ZoomIn, ZoomOut, RotateCcw, Loader } from 'lucide-react';
import Badge from '../components/ui/Badge';
import SectionCard from '../components/ui/SectionCard';
import weatherApi from '../services/weatherApi';
import { findDriverProfile, getDriverImpact } from '../data/urbanHeatDrivers';

const severityColor: Record<string, string> = {
  critical: '#ef4444',
  high: '#f97316',
  medium: '#eab308',
  low: '#22c55e',
};

function normalizeCoordinates(lat: number, lon: number) {
  // Convert lat/lon to SVG coordinates (0-100, 0-60)
  const x = ((lon + 180) / 360) * 100;
  const y = ((90 - lat) / 180) * 60;
  return { x, y };
}

export default function HeatMapPage() {
  const [heatPoints, setHeatPoints] = useState<any[]>([]);
  const [selected, setSelected] = useState<any | null>(null);
  const [filter, setFilter] = useState<string>('all');
  const [hoveredPoint, setHoveredPoint] = useState<any | null>(null);
  const [zoom, setZoom] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const data = await weatherApi.getGlobalHeatDistribution();
        const points = data.map(item => ({
          ...normalizeCoordinates(item.lat, item.lon),
          temp: item.temp,
          city: item.city,
          country: item.country,
          severity: item.severity,
        }));
        setHeatPoints(points);
      } catch (error) {
        console.error('Error fetching heat data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    // Refresh every 5 minutes
    const interval = setInterval(fetchData, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const filtered = heatPoints.filter(p => filter === 'all' || p.severity === filter);
  const selectedProfile = selected ? findDriverProfile(selected.city) : findDriverProfile();
  const selectedDriverImpacts = selected ? getDriverImpact(selectedProfile).slice(0, 4) : [];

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
      {/* Header controls */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap items-center gap-3"
      >
        <div className="flex items-center gap-2 glass px-3 py-2 rounded-xl">
          <Filter size={14} className="text-dark-400" />
          <span className="text-xs text-dark-400">Filter:</span>
          {['all', 'critical', 'high', 'medium', 'low'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`text-xs px-2.5 py-1 rounded-lg capitalize transition-all ${
                filter === f ? 'bg-emerald-500/20 text-emerald-400 font-semibold' : 'text-dark-400 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-2">
          <button onClick={() => setZoom(z => Math.min(z + 0.2, 2))} className="p-2 glass rounded-lg hover:bg-white/10 transition-all text-dark-400 hover:text-white">
            <ZoomIn size={14} />
          </button>
          <button onClick={() => setZoom(z => Math.max(z - 0.2, 0.5))} className="p-2 glass rounded-lg hover:bg-white/10 transition-all text-dark-400 hover:text-white">
            <ZoomOut size={14} />
          </button>
          <button onClick={() => setZoom(1)} className="p-2 glass rounded-lg hover:bg-white/10 transition-all text-dark-400 hover:text-white">
            <RotateCcw size={14} />
          </button>
          <Badge label="LIVE DATA" color="green" pulse />
        </div>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Map */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="xl:col-span-3 glass rounded-2xl border border-white/5 overflow-hidden"
          style={{ minHeight: '500px' }}
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
            <div>
              <h3 className="font-display font-semibold text-white">Global Heat Distribution</h3>
              <p className="text-xs text-dark-400 mt-0.5">Click a hotspot for details</p>
            </div>
            <div className="flex items-center gap-2">
              <Layers size={14} className="text-dark-500" />
              <span className="text-xs text-dark-400">Temperature Layer</span>
            </div>
          </div>

          <div className="relative overflow-hidden" style={{ height: '460px', background: 'linear-gradient(180deg, #0a1628 0%, #051220 100%)' }}>
            {/* SVG World Map simplified */}
            <svg
              viewBox="0 0 100 60"
              className="w-full h-full"
              style={{ transform: `scale(${zoom})`, transformOrigin: 'center', transition: 'transform 0.3s ease' }}
            >
              {/* Background ocean */}
              <rect width="100" height="60" fill="#0a1628" />

              {/* Simplified continent outlines */}
              {/* North America */}
              <path d="M 10,8 L 35,8 L 38,15 L 35,22 L 30,28 L 24,30 L 20,35 L 15,33 L 10,25 L 8,16 Z" fill="#0f2240" stroke="rgba(59,130,246,0.15)" strokeWidth="0.2" />
              {/* South America */}
              <path d="M 20,35 L 30,34 L 32,38 L 30,50 L 25,55 L 20,52 L 18,45 Z" fill="#0f2240" stroke="rgba(59,130,246,0.15)" strokeWidth="0.2" />
              {/* Europe */}
              <path d="M 43,8 L 54,8 L 56,12 L 52,16 L 46,17 L 42,14 Z" fill="#0f2240" stroke="rgba(59,130,246,0.15)" strokeWidth="0.2" />
              {/* Africa */}
              <path d="M 46,18 L 57,17 L 60,20 L 60,38 L 55,48 L 48,48 L 43,38 L 42,24 Z" fill="#0f2240" stroke="rgba(59,130,246,0.15)" strokeWidth="0.2" />
              {/* Asia */}
              <path d="M 55,6 L 90,6 L 93,12 L 88,20 L 82,24 L 75,28 L 65,30 L 58,26 L 55,18 L 52,12 Z" fill="#0f2240" stroke="rgba(59,130,246,0.15)" strokeWidth="0.2" />
              {/* Australia */}
              <path d="M 78,36 L 90,34 L 93,40 L 90,48 L 80,50 L 75,44 L 76,38 Z" fill="#0f2240" stroke="rgba(59,130,246,0.15)" strokeWidth="0.2" />

              {/* Heat gradient overlay zones */}
              {filtered.map((point, i) => (
                <g key={i}>
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={5}
                    fill={severityColor[point.severity]}
                    opacity={0.08}
                  />
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={3}
                    fill={severityColor[point.severity]}
                    opacity={0.12}
                  />
                </g>
              ))}

              {/* Hotspot markers */}
              {filtered.map((point, i) => (
                <g
                  key={`marker-${i}`}
                  onClick={() => setSelected(selected?.city === point.city ? null : point)}
                  onMouseEnter={() => setHoveredPoint(point)}
                  onMouseLeave={() => setHoveredPoint(null)}
                  style={{ cursor: 'pointer' }}
                >
                  {/* Pulse ring */}
                  {point.severity === 'critical' && (
                    <circle
                      cx={point.x}
                      cy={point.y}
                      r={2.5}
                      fill="none"
                      stroke={severityColor[point.severity]}
                      strokeWidth="0.5"
                      opacity={0.4}
                    >
                      <animate attributeName="r" values="2;4" dur="1.5s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.6;0" dur="1.5s" repeatCount="indefinite" />
                    </circle>
                  )}
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={1.8}
                    fill={severityColor[point.severity]}
                    stroke={selected?.city === point.city ? 'white' : 'rgba(255,255,255,0.3)'}
                    strokeWidth={selected?.city === point.city ? '0.5' : '0.2'}
                  />
                  <text
                    x={point.x}
                    y={point.y - 2.5}
                    textAnchor="middle"
                    fill="white"
                    fontSize="1.8"
                    fontWeight="bold"
                    style={{ pointerEvents: 'none' }}
                  >
                    {point.temp}°
                  </text>
                </g>
              ))}
            </svg>

            {/* Legend */}
            <div className="absolute bottom-4 left-4 glass rounded-xl p-3">
              <p className="text-[10px] text-dark-400 mb-2 font-semibold uppercase tracking-wider">Temperature</p>
              <div className="flex items-center gap-1 mb-1">
                <div className="w-16 h-2 rounded-full" style={{ background: 'linear-gradient(90deg, #22c55e, #eab308, #f97316, #ef4444)' }} />
              </div>
              <div className="flex justify-between text-[9px] text-dark-500">
                <span>30°C</span>
                <span>40°C</span>
                <span>50°C+</span>
              </div>
            </div>

            {/* Tooltip on hover */}
            {hoveredPoint && !selected && (
              <div className="absolute top-4 left-4 glass-strong rounded-xl p-3 border border-white/10 pointer-events-none">
                <div className="flex items-center gap-2">
                  <MapPin size={12} style={{ color: severityColor[hoveredPoint.severity] }} />
                  <span className="text-sm font-semibold text-white">{hoveredPoint.city}</span>
                </div>
                <div className="text-xs text-dark-400 mt-1">{hoveredPoint.country}</div>
                <div className="text-lg font-display font-bold mt-1" style={{ color: severityColor[hoveredPoint.severity] }}>
                  {hoveredPoint.temp}°C
                </div>
              </div>
            )}

            {/* Selected detail */}
            {selected && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-4 left-4 glass-strong rounded-xl p-4 border border-white/15 min-w-48"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <MapPin size={13} style={{ color: severityColor[selected.severity] }} />
                    <span className="font-semibold text-white text-sm">{selected.city}</span>
                  </div>
                  <button onClick={() => setSelected(null)} className="text-dark-500 hover:text-white text-xs">✕</button>
                </div>
                <div className="text-xs text-dark-400 mb-3">{selected.country}</div>
                <div className="text-3xl font-display font-bold mb-1" style={{ color: severityColor[selected.severity] }}>
                  {selected.temp}°C
                </div>
                <Badge
                  label={selected.severity.toUpperCase()}
                  color={selected.severity === 'critical' ? 'red' : selected.severity === 'high' ? 'orange' : selected.severity === 'medium' ? 'yellow' : 'green'}
                  pulse={selected.severity === 'critical'}
                />
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Side panel */}
        <div className="space-y-4">
          <SectionCard title="Hotspot Summary" delay={0.2}>
            <div className="grid grid-cols-2 gap-3">
              {(['critical', 'high', 'medium', 'low'] as const).map((sev) => (
                <div key={sev} className="glass rounded-xl p-3 text-center">
                  <div className="text-xl font-display font-bold" style={{ color: severityColor[sev] }}>
                    {heatPoints.filter(p => p.severity === sev).length}
                  </div>
                  <div className="text-[10px] text-dark-400 capitalize mt-0.5">{sev}</div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Top Hotspots" delay={0.25}>
            <div className="space-y-2">
              {heatPoints.sort((a, b) => b.temp - a.temp).slice(0, 6).map((p, i) => (
                <motion.div
                  key={p.city}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                  onClick={() => setSelected(p)}
                  className="flex items-center gap-2 p-2 rounded-xl hover:bg-white/5 cursor-pointer transition-colors"
                >
                  <span className="text-xs text-dark-500 w-4">{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-white truncate">{p.city}</p>
                    <p className="text-[10px] text-dark-500">{p.country}</p>
                  </div>
                  <span className="text-sm font-bold" style={{ color: severityColor[p.severity] }}>{p.temp}°</span>
                </motion.div>
              ))}
            </div>
          </SectionCard>
          {selected && (
            <SectionCard title="Driver Impact Analysis" delay={0.3}>
              <div className="space-y-3">
                <p className="text-xs text-dark-400">Key factors driving heat stress for {selected.city}</p>
                {selectedDriverImpacts.map((driver) => (
                  <div key={driver.label} className="glass rounded-xl p-3">
                    <div className="flex items-center justify-between text-sm text-white font-semibold">
                      <span>{driver.label}</span>
                      <span>{driver.contribution}%</span>
                    </div>
                    <div className="h-2 mt-2 rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full rounded-full bg-emerald-400" style={{ width: `${driver.contribution}%` }} />
                    </div>
                  </div>
                ))}
                <div className="text-[11px] text-dark-400">This analysis uses vegetation, albedo, built-up density, wind speed and humidity proxies to estimate urban heat stress.</div>
              </div>
            </SectionCard>
          )}
        </div>
      </div>
    </div>
  );
}
