const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV ? 'http://localhost:5000/api' : '/api')).replace(/\/$/, '');

interface WeatherData {
  temp: number;
  feels_like: number;
  humidity: number;
  wind_speed: number;
  description: string;
  timestamp: string;
}

interface AlertItem {
  id: string;
  city: string;
  country: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  temperature: number;
  feels_like: number;
  humidity: number;
  wind_speed: number;
  description: string;
  message: string;
  timestamp: string;
  coordinates: [number, number];
}

interface ForecastData {
  date: string;
  predicted: number;
  temp_min: number;
  humidity: number;
  description: string;
}

interface HeatIndexPoint {
  hour: string;
  value: number;
}

interface TemperatureTimelineData {
  month: string;
  temp: number;
  humidity: number;
  feels: number;
}

interface HeatPoint {
  city: string;
  country: string;
  temp: number;
  feels_like: number;
  humidity: number;
  description: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  lat: number;
  lon: number;
}

class WeatherAPI {
  async getAlerts(): Promise<AlertItem[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/alerts`);
      if (!response.ok) throw new Error('Failed to fetch alerts');
      const data = await response.json();
      return data.alerts || [];
    } catch (error) {
      console.error('Error fetching alerts:', error);
      return [];
    }
  }

  async getWeather(lat: number, lon: number, city: string, country: string): Promise<WeatherData | null> {
    try {
      const response = await fetch(`${API_BASE_URL}/weather`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lat, lon, city, country }),
      });
      if (!response.ok) throw new Error('Failed to fetch weather');
      return await response.json();
    } catch (error) {
      console.error('Error fetching weather:', error);
      return null;
    }
  }

  async getForecast(lat: number, lon: number): Promise<ForecastData[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/forecast`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lat, lon }),
      });
      if (!response.ok) throw new Error('Failed to fetch forecast');
      const data = await response.json();
      return data.forecast || [];
    } catch (error) {
      console.error('Error fetching forecast:', error);
      return [];
    }
  }

  async getTemperatureTimeline(lat?: number, lon?: number): Promise<TemperatureTimelineData[]> {
    try {
      let url = `${API_BASE_URL}/temperature-timeline`;
      if (lat && lon) {
        url += `?lat=${lat}&lon=${lon}`;
      }
      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch temperature timeline');
      const data = await response.json();
      return data.timeline || [];
    } catch (error) {
      console.error('Error fetching temperature timeline:', error);
      return [];
    }
  }

  async getHeatIndex(lat?: number, lon?: number): Promise<HeatIndexPoint[]> {
    try {
      let url = `${API_BASE_URL}/heat-index`;
      if (lat && lon) {
        url += `?lat=${lat}&lon=${lon}`;
      }
      const response = await fetch(url);
      if (!response.ok) throw new Error('Failed to fetch heat index');
      const data = await response.json();
      return data.heatIndex || [];
    } catch (error) {
      console.error('Error fetching heat index:', error);
      return [];
    }
  }

  async getGlobalHeatDistribution(): Promise<HeatPoint[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/global-heat-distribution`);
      if (!response.ok) throw new Error('Failed to fetch global heat distribution');
      const data = await response.json();
      return data.heatPoints || [];
    } catch (error) {
      console.error('Error fetching global heat distribution:', error);
      return [];
    }
  }

  async searchWeather(city: string): Promise<any> {
    try {
      const response = await fetch(`${API_BASE_URL}/search-weather?city=${encodeURIComponent(city)}`);
      if (!response.ok) throw new Error('Failed to search weather');
      return await response.json();
    } catch (error) {
      console.error('Error searching weather:', error);
      return null;
    }
  }

  async getHealthStatus(): Promise<boolean> {
    try {
      const response = await fetch(`${API_BASE_URL}/health`);
      return response.ok;
    } catch (error) {
      console.error('Error checking health status:', error);
      return false;
    }
  }
}

export default new WeatherAPI();
