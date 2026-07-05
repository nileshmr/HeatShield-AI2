import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Leaf, Building2, Sun, Droplets, Waves, Trees,
  Thermometer, DollarSign, Wind, Play, RotateCcw, Info,
} from 'lucide-react';
import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip,
} from 'recharts';
import SectionCard from '../components/ui/SectionCard';
import { useSearch } from '../contexts/SearchContext';
import {
  simulateCoolingScenario,
  findDriverProfile,
  CoolingScenarioResult,
} from '../data/urbanHeatDrivers';
import { coolingMethods } from '../data/mockData';

const iconMap: Record<string, React.ComponentType<any>> = {
  Leaf, Building2, Sun, Droplets, Waves, Trees,
};

const colorMap: Record<string, string> = {
  green: '#10b981',
  blue: '#3b82f6',
  emerald: '#34d399',
  cyan: '#06b6d4',
  yellow: '#f59e0b',
};

export default function CoolingSimulator() {
  const [selected, setSelected] = useState<string[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [result, setResult] = useState<null | CoolingScenarioResult>(null);
  const [baseTemp, setBaseTemp] = useState(42);
  const { selectedLocation } = useSearch();

  const toggle = (id: string) => {
    setResult(null);
    setSelected(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const simulate = () => {
    if (!selected.length) return;
    setIsSimulating(true);
    setTimeout(() => {
      const scenarioResult = simulateCoolingScenario(profile, selected, ambientTemp);
      setResult(scenarioResult);
      setIsSimulating(false);
    }, 1400);
  };

  const reset = () => {
    setSelected([]);
    setResult(null);
  };

  const profile = findDriverProfile(selectedLocation?.city);
  const ambientTemp = selectedLocation?.temperature ?? baseTemp;
  const activeMethods = coolingMethods.filter(m => selected.includes(m.id));

  const radarData = [
    { subject: 'Effectiveness', value: activeMethods.length ? activeMethods.reduce((s, m) => s + m.effectiveness, 0) / activeMethods.length : 0 },
    { subject: 'Cost Efficiency', value: activeMethods.length ? Math.max(0, 100 - activeMethods.reduce((s, m) => s + m.cost, 0) / activeMethods.length) : 0 },
    { subject: 'CO₂ Impact', value: activeMethods.length ? Math.min((activeMethods.reduce((s, m) => s + m.co2Saved, 0) / activeMethods.length) * 10, 100) : 0 },
    { subject: 'Scalability', value: activeMethods.length ? 78 : 0 },
    { subject: 'Speed', value: activeMethods.length ? 65 : 0 },
    { subject: 'Longevity', value: activeMethods.length ? 82 : 0 },
  ];

  const barData = coolingMethods.map(m => ({
    name: m.name.split(' ')[0],
    effectiveness: m.effectiveness,
    cost: m.cost,
    co2: m.co2Saved * 10,
    active: selected.includes(m.id),
  }));

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Intro */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-2xl border border-emerald-500/15 p-5"
      >
        <div className="flex items-start gap-4">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/15 flex items-center justify-center flex-shrink-0 mt-0.5">
            <Info size={16} className="text-emerald-400" />
          </div>
          <div>
            <h3 className="font-semibold text-white mb-1">How to use the simulator</h3>
            <p className="text-sm text-dark-400">
              Select one or more urban cooling strategies below, then click "Run Simulation" to see the projected impact on temperature, CO₂ savings, and cost. Combine multiple methods for compounded effects.
            </p>
          </div>
          <div className="ml-auto flex-shrink-0 hidden sm:block">
            <div className="text-right">
              <div className="text-xs text-dark-400">Base Temperature</div>
              <div className="text-2xl font-display font-bold text-orange-400">{baseTemp}°C</div>
              <input
                type="range" min="30" max="55" value={baseTemp}
                onChange={e => setBaseTemp(+e.target.value)}
                className="w-24 mt-1 accent-emerald-500"
              />
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Methods grid */}
        <div className="xl:col-span-2 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {coolingMethods.map((method, i) => {
              const Icon = iconMap[method.icon] ?? Leaf;
              const isActive = selected.includes(method.id);
              const color = colorMap[method.color] ?? '#10b981';

              return (
                <motion.div
                  key={method.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  whileHover={{ y: -2 }}
                  onClick={() => toggle(method.id)}
                  className={`glass rounded-2xl p-5 cursor-pointer transition-all border ${
                    isActive ? 'border-emerald-500/30 bg-emerald-500/5' : 'border-white/5 hover:border-white/15'
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ background: `${color}20` }}
                    >
                      <Icon size={18} style={{ color }} />
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                      isActive ? 'border-emerald-500 bg-emerald-500' : 'border-white/20'
                    }`}>
                      {isActive && <div className="w-2 h-2 bg-white rounded-full" />}
                    </div>
                  </div>
                  <h4 className="font-semibold text-white mb-1.5">{method.name}</h4>
                  <p className="text-xs text-dark-400 mb-4 leading-relaxed">{method.description}</p>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div>
                      <div className="text-sm font-bold" style={{ color }}>{method.effectiveness}%</div>
                      <div className="text-[10px] text-dark-500">Effective</div>
                    </div>
                    <div>
                      <div className="text-sm font-bold text-blue-400">${method.cost}</div>
                      <div className="text-[10px] text-dark-500">Cost/unit</div>
                    </div>
                    <div>
                      <div className="text-sm font-bold text-emerald-400">{method.co2Saved}t</div>
                      <div className="text-[10px] text-dark-500">CO₂ saved</div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Action buttons */}
          <div className="flex gap-3">
            <button
              onClick={simulate}
              disabled={!selected.length || isSimulating}
              className="btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSimulating ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Simulating...
                </>
              ) : (
                <>
                  <Play size={15} />
                  Run Simulation ({selected.length} selected)
                </>
              )}
            </button>
            <button onClick={reset} className="btn-secondary flex items-center gap-2">
              <RotateCcw size={14} />
              Reset
            </button>
          </div>
        </div>

        {/* Results panel */}
        <div className="space-y-4">
          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass rounded-2xl border border-emerald-500/20 p-5 glow-green"
              >
                <h4 className="font-semibold text-white mb-4 flex items-center gap-2">
                  <Thermometer size={16} className="text-emerald-400" />
                  Simulation Results
                </h4>
                <div className="space-y-4">
                  <div className="text-center py-4 glass rounded-xl">
                    <div className="text-xs text-dark-400 mb-1">Heat Stress Reduction</div>
                    <div className="text-4xl font-display font-bold text-emerald-400">-{result.reduction}°C</div>
                    <div className="text-xs text-dark-500 mt-1">Stress {result.baseHeatStress}° → {result.adjustedHeatStress}°</div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="text-center py-3 glass rounded-xl">
                      <Wind size={14} className="text-blue-400 mx-auto mb-1" />
                      <div className="text-xl font-bold text-blue-400">{result.co2Saved}t</div>
                      <div className="text-[10px] text-dark-400">CO₂/yr saved</div>
                    </div>
                    <div className="text-center py-3 glass rounded-xl">
                      <DollarSign size={14} className="text-yellow-400 mx-auto mb-1" />
                      <div className="text-xl font-bold text-yellow-400">${result.cost}k</div>
                      <div className="text-[10px] text-dark-400">Est. cost</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Radar chart */}
          {activeMethods.length > 0 && (
            <>
              <SectionCard title="Method Analysis" delay={0.1} noPadding>
                <div className="px-4 pb-4">
                  <ResponsiveContainer width="100%" height={200}>
                    <RadarChart data={radarData}>
                      <PolarGrid stroke="rgba(255,255,255,0.06)" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 9 }} />
                      <Radar dataKey="value" stroke="#10b981" fill="#10b981" fillOpacity={0.15} strokeWidth={1.5} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </SectionCard>
              {result && (
                <SectionCard title="Optimized Cooling Strategy" delay={0.2} noPadding>
                  <div className="px-4 pb-4 space-y-3">
                    <div className="text-xs text-dark-400">Target city:</div>
                    <div className="text-lg font-semibold text-white">{profile.city}</div>
                    <div className="text-xs text-dark-400">Physics-informed model uses vegetation, albedo, built-up density, wind and humidity to estimate urban heat stress.</div>
                    <div className="grid grid-cols-1 gap-2">
                      <div className="glass rounded-xl p-3">
                        <div className="text-[11px] text-dark-400">Recommended interventions</div>
                        <div className="mt-2 text-sm font-semibold text-white">{result.recommendedMethods.join(', ') || 'Select cooling strategies'}</div>
                      </div>
                      <div className="glass rounded-xl p-3">
                        <div className="text-[11px] text-dark-400">Top effective interventions</div>
                        <div className="mt-2 text-sm font-semibold text-white">{result.effectiveInterventions.join(', ') || 'None selected'}</div>
                      </div>
                      <div className="glass rounded-xl p-3">
                        <div className="text-[11px] text-dark-400">Driver Analysis</div>
                        <div className="mt-2 text-sm text-white">Vegetation, albedo, built-up density, wind and humidity are the primary physics-informed drivers.</div>
                      </div>
                    </div>
                  </div>
                </SectionCard>
              )}
            </>
          )}

          {/* Comparison chart */}
          <SectionCard title="Method Comparison" delay={0.2} noPadding>
            <div className="px-4 pb-4">
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={barData} barCategoryGap="20%">
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                  <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 9 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748b', fontSize: 9 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                    content={({ active, payload, label }: any) =>
                      active && payload?.length ? (
                        <div className="glass-strong rounded-xl border border-white/10 p-2 text-xs">
                          <p className="text-white font-semibold mb-1">{label}</p>
                          {payload.map((p: any) => (
                            <p key={p.name} style={{ color: p.fill }}>{p.name}: {p.value}</p>
                          ))}
                        </div>
                      ) : null
                    }
                  />
                  <Bar dataKey="effectiveness" name="Effectiveness" fill="#10b981" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="cost" name="Cost" fill="#3b82f6" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
