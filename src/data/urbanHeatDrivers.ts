export interface UrbanHeatDriverProfile {
  city: string;
  lat: number;
  lon: number;
  vegetation: number; // percent green cover
  albedo: number; // surface reflectivity (0.0 - 1.0)
  builtUpDensity: number; // percent built environment
  windSpeed: number; // m/s
  humidity: number; // percent
  surfaceTempBias: number; // additional LST bias relative to air temperature
  baselineAmbient: number; // representative ambient temperature
}

export interface DriverImpact {
  label: string;
  value: number;
  contribution: number;
}

export interface CoolingScenarioResult {
  baseHeatStress: number;
  adjustedHeatStress: number;
  reduction: number;
  estimatedSurfaceTemp: number;
  cost: number;
  co2Saved: number;
  recommendedMethods: string[];
  effectiveInterventions: string[];
}

export type InterventionId =
  | 'green-roofs'
  | 'cool-pavements'
  | 'urban-forests'
  | 'misting-systems'
  | 'solar-reflectors'
  | 'water-bodies';

export const urbanDriverProfiles: Record<string, UrbanHeatDriverProfile> = {
  Delhi: {
    city: 'Delhi',
    lat: 28.6139,
    lon: 77.2090,
    vegetation: 18,
    albedo: 0.16,
    builtUpDensity: 92,
    windSpeed: 1.8,
    humidity: 38,
    surfaceTempBias: 3.6,
    baselineAmbient: 42,
  },
  Baghdad: {
    city: 'Baghdad',
    lat: 33.3152,
    lon: 44.3661,
    vegetation: 10,
    albedo: 0.14,
    builtUpDensity: 88,
    windSpeed: 2.0,
    humidity: 28,
    surfaceTempBias: 4.0,
    baselineAmbient: 43,
  },
  Phoenix: {
    city: 'Phoenix',
    lat: 33.4484,
    lon: -112.0740,
    vegetation: 22,
    albedo: 0.18,
    builtUpDensity: 76,
    windSpeed: 3.1,
    humidity: 15,
    surfaceTempBias: 2.8,
    baselineAmbient: 41,
  },
  Karachi: {
    city: 'Karachi',
    lat: 24.8607,
    lon: 67.0011,
    vegetation: 12,
    albedo: 0.17,
    builtUpDensity: 85,
    windSpeed: 2.4,
    humidity: 68,
    surfaceTempBias: 3.2,
    baselineAmbient: 39,
  },
  Riyadh: {
    city: 'Riyadh',
    lat: 24.7136,
    lon: 46.6753,
    vegetation: 9,
    albedo: 0.15,
    builtUpDensity: 90,
    windSpeed: 2.2,
    humidity: 22,
    surfaceTempBias: 4.1,
    baselineAmbient: 44,
  },
  Athens: {
    city: 'Athens',
    lat: 37.9838,
    lon: 23.7275,
    vegetation: 25,
    albedo: 0.19,
    builtUpDensity: 79,
    windSpeed: 2.8,
    humidity: 45,
    surfaceTempBias: 2.4,
    baselineAmbient: 35,
  },
  Madrid: {
    city: 'Madrid',
    lat: 40.4168,
    lon: -3.7038,
    vegetation: 28,
    albedo: 0.20,
    builtUpDensity: 74,
    windSpeed: 3.0,
    humidity: 40,
    surfaceTempBias: 2.2,
    baselineAmbient: 34,
  },
  'Los Angeles': {
    city: 'Los Angeles',
    lat: 34.0522,
    lon: -118.2437,
    vegetation: 33,
    albedo: 0.21,
    builtUpDensity: 71,
    windSpeed: 3.6,
    humidity: 42,
    surfaceTempBias: 2.0,
    baselineAmbient: 34,
  },
  Bangkok: {
    city: 'Bangkok',
    lat: 13.7563,
    lon: 100.5018,
    vegetation: 21,
    albedo: 0.18,
    builtUpDensity: 88,
    windSpeed: 2.0,
    humidity: 78,
    surfaceTempBias: 3.4,
    baselineAmbient: 35,
  },
  Shanghai: {
    city: 'Shanghai',
    lat: 31.2304,
    lon: 121.4737,
    vegetation: 24,
    albedo: 0.18,
    builtUpDensity: 82,
    windSpeed: 3.2,
    humidity: 72,
    surfaceTempBias: 3.1,
    baselineAmbient: 33,
  },
  Lahore: {
    city: 'Lahore',
    lat: 31.5204,
    lon: 74.3587,
    vegetation: 16,
    albedo: 0.17,
    builtUpDensity: 89,
    windSpeed: 1.9,
    humidity: 55,
    surfaceTempBias: 3.5,
    baselineAmbient: 39,
  },
  Cairo: {
    city: 'Cairo',
    lat: 30.0444,
    lon: 31.2357,
    vegetation: 14,
    albedo: 0.16,
    builtUpDensity: 87,
    windSpeed: 2.3,
    humidity: 39,
    surfaceTempBias: 3.7,
    baselineAmbient: 38,
  },
  Nairobi: {
    city: 'Nairobi',
    lat: -1.2921,
    lon: 36.8219,
    vegetation: 35,
    albedo: 0.22,
    builtUpDensity: 68,
    windSpeed: 3.4,
    humidity: 65,
    surfaceTempBias: 1.8,
    baselineAmbient: 30,
  },
  Houston: {
    city: 'Houston',
    lat: 29.7604,
    lon: -95.3698,
    vegetation: 31,
    albedo: 0.20,
    builtUpDensity: 77,
    windSpeed: 2.7,
    humidity: 72,
    surfaceTempBias: 2.3,
    baselineAmbient: 34,
  },
};

const interventionEffects: Record<InterventionId, Partial<UrbanHeatDriverProfile>> = {
  'green-roofs': { vegetation: 18, surfaceTempBias: -1.0 },
  'cool-pavements': { albedo: 0.10, surfaceTempBias: -0.8 },
  'urban-forests': { vegetation: 24, windSpeed: 0.4, surfaceTempBias: -1.5 },
  'misting-systems': { humidity: 6, surfaceTempBias: -0.9 },
  'solar-reflectors': { albedo: 0.14, surfaceTempBias: -0.9 },
  'water-bodies': { humidity: 10, surfaceTempBias: -1.2 },
};

const interventionMeta: Record<InterventionId, { name: string; cost: number; effectiveness: number }> = {
  'green-roofs': { name: 'Green Roofs', cost: 65, effectiveness: 88 },
  'cool-pavements': { name: 'Cool Pavements', cost: 45, effectiveness: 72 },
  'urban-forests': { name: 'Urban Forests', cost: 30, effectiveness: 94 },
  'misting-systems': { name: 'Misting Systems', cost: 25, effectiveness: 65 },
  'solar-reflectors': { name: 'Solar Reflectors', cost: 55, effectiveness: 79 },
  'water-bodies': { name: 'Urban Water Bodies', cost: 70, effectiveness: 83 },
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function predictHeatStress(profile: UrbanHeatDriverProfile, ambientTemp: number) {
  const vegImpact = (100 - profile.vegetation) / 100 * 0.20;
  const albedoImpact = (0.25 - profile.albedo) * 0.90;
  const densityImpact = profile.builtUpDensity / 100 * 0.24;
  const windImpact = Math.max(0, 1 - profile.windSpeed / 10) * 0.14;
  const humidityImpact = profile.humidity / 100 * 0.08;
  const driverFactor = vegImpact + albedoImpact + densityImpact + windImpact + humidityImpact;
  const stress = ambientTemp + driverFactor * 10 + profile.surfaceTempBias;
  return Math.round(stress * 10) / 10;
}

export function getDriverImpact(profile: UrbanHeatDriverProfile): DriverImpact[] {
  const vegImpact = (100 - profile.vegetation) / 100 * 0.20;
  const albedoImpact = (0.25 - profile.albedo) * 0.90;
  const densityImpact = profile.builtUpDensity / 100 * 0.24;
  const windImpact = Math.max(0, 1 - profile.windSpeed / 10) * 0.14;
  const humidityImpact = profile.humidity / 100 * 0.08;
  const total = vegImpact + albedoImpact + densityImpact + windImpact + humidityImpact;

  return [
    { label: 'Vegetation deficit', value: 100 - profile.vegetation, contribution: Math.round((vegImpact / total) * 100) },
    { label: 'Low albedo', value: Math.round(profile.albedo * 100), contribution: Math.round((albedoImpact / total) * 100) },
    { label: 'Built form intensity', value: profile.builtUpDensity, contribution: Math.round((densityImpact / total) * 100) },
    { label: 'Low wind cooling', value: profile.windSpeed, contribution: Math.round((windImpact / total) * 100) },
    { label: 'High humidity', value: profile.humidity, contribution: Math.round((humidityImpact / total) * 100) },
  ].sort((a, b) => b.contribution - a.contribution);
}

export function simulateCoolingScenario(
  profile: UrbanHeatDriverProfile,
  selectedMethodIds: string[],
  ambientTemp: number,
): CoolingScenarioResult {
  const baseHeatStress = predictHeatStress(profile, ambientTemp);
  const selectedInterventions = selectedMethodIds.filter(
    (id): id is InterventionId => id in interventionEffects,
  );
  const modifier = selectedInterventions.reduce<Partial<UrbanHeatDriverProfile>>((acc, id) => {
    const effect = interventionEffects[id];
    if (!effect) return acc;
    return {
      vegetation: (acc.vegetation ?? profile.vegetation) + (effect.vegetation ?? 0),
      albedo: (acc.albedo ?? profile.albedo) + (effect.albedo ?? 0),
      windSpeed: (acc.windSpeed ?? profile.windSpeed) + (effect.windSpeed ?? 0),
      humidity: (acc.humidity ?? profile.humidity) + (effect.humidity ?? 0),
      surfaceTempBias: (acc.surfaceTempBias ?? profile.surfaceTempBias) + (effect.surfaceTempBias ?? 0),
    };
  }, {
    vegetation: profile.vegetation,
    albedo: profile.albedo,
    windSpeed: profile.windSpeed,
    humidity: profile.humidity,
    surfaceTempBias: profile.surfaceTempBias,
  });

  const methodIds = selectedMethodIds.filter(
    (id): id is InterventionId => id in interventionMeta,
  );
  const methodMeta = methodIds.map((id) => interventionMeta[id]);

  const adjustedProfile: UrbanHeatDriverProfile = {
    ...profile,
    vegetation: clamp(modifier.vegetation ?? profile.vegetation, 0, 100),
    albedo: clamp(modifier.albedo ?? profile.albedo, 0.05, 0.45),
    windSpeed: clamp(modifier.windSpeed ?? profile.windSpeed, 0, 20),
    humidity: clamp(modifier.humidity ?? profile.humidity, 0, 100),
    surfaceTempBias: modifier.surfaceTempBias ?? profile.surfaceTempBias,
  };

  const adjustedHeatStress = predictHeatStress(adjustedProfile, ambientTemp);
  const reduction = Math.max(0, baseHeatStress - adjustedHeatStress);

  const recommendedMethods = methodMeta
    .slice()
    .sort((a, b) => (b.effectiveness / b.cost) - (a.effectiveness / a.cost))
    .map(item => item.name);

  const effectiveInterventions = methodMeta
    .slice()
    .sort((a, b) => b.effectiveness - a.effectiveness)
    .map(item => item.name);

  const cost = methodMeta.reduce((sum, item) => sum + item.cost, 0);
  const co2Saved = Math.round(methodMeta.reduce((sum, item) => sum + item.effectiveness * 0.08, 10) * 10) / 10;

  return {
    baseHeatStress,
    adjustedHeatStress: Math.round(adjustedHeatStress * 10) / 10,
    reduction: Math.round(reduction * 10) / 10,
    estimatedSurfaceTemp: Math.round((ambientTemp + adjustedProfile.surfaceTempBias) * 10) / 10,
    cost,
    co2Saved,
    recommendedMethods,
    effectiveInterventions,
  };
}

export function findDriverProfile(city?: string) {
  if (!city) return urbanDriverProfiles['Delhi'];
  const normalized = city.toLowerCase();
  const exact = urbanDriverProfiles[city];
  if (exact) return exact;
  const found = Object.values(urbanDriverProfiles).find((profile) => profile.city.toLowerCase() === normalized);
  if (found) return found;
  const partial = Object.values(urbanDriverProfiles).find((profile) => profile.city.toLowerCase().includes(normalized) || normalized.includes(profile.city.toLowerCase()));
  return partial ?? urbanDriverProfiles['Delhi'];
}
