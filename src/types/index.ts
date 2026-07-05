export interface NavItem {
  id: string;
  label: string;
  path: string;
  icon: string;
}

export interface StatCard {
  id: string;
  label: string;
  value: string;
  change: number;
  unit: string;
  trend: 'up' | 'down' | 'neutral';
  color: 'green' | 'blue' | 'orange' | 'red';
}

export interface AlertItem {
  id: string;
  city: string;
  country: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  temperature: number;
  message: string;
  timestamp: string;
  coordinates: [number, number];
}

export interface PredictionData {
  date: string;
  predicted: number;
  actual?: number;
  confidence: number;
  lower: number;
  upper: number;
}

export interface UrbanHeatDriverProfile {
  city: string;
  lat: number;
  lon: number;
  vegetation: number;
  albedo: number;
  builtUpDensity: number;
  windSpeed: number;
  humidity: number;
  surfaceTempBias: number;
  baselineAmbient: number;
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
  recommendedMethods: string[];
  effectiveInterventions: string[];
  cost: number;
  co2Saved: number;
}

export interface CoolingMethod {
  id: string;
  name: string;
  description: string;
  effectiveness: number;
  cost: number;
  co2Saved: number;
  icon: string;
  color: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}
