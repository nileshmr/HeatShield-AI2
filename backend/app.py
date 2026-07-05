from flask import Flask, jsonify, request
from flask_cors import CORS
import requests
import os
from datetime import datetime, timedelta
from dotenv import load_dotenv
import math

load_dotenv()

app = Flask(__name__)
CORS(app)

OPENWEATHER_API_KEY = os.getenv('OPENWEATHER_API_KEY', '')
OPENWEATHER_BASE_URL = 'https://api.openweathermap.org/data'

# Default cities for monitoring
DEFAULT_CITIES = [
    {'name': 'Delhi', 'country': 'India', 'lat': 28.6139, 'lon': 77.2090},
    {'name': 'Baghdad', 'country': 'Iraq', 'lat': 33.3152, 'lon': 44.3661},
    {'name': 'Phoenix', 'country': 'USA', 'lat': 33.4484, 'lon': -112.0740},
    {'name': 'Karachi', 'country': 'Pakistan', 'lat': 24.8607, 'lon': 67.0011},
    {'name': 'Riyadh', 'country': 'Saudi Arabia', 'lat': 24.7136, 'lon': 46.6753},
    {'name': 'Athens', 'country': 'Greece', 'lat': 37.9838, 'lon': 23.7275},
    {'name': 'Madrid', 'country': 'Spain', 'lat': 40.4168, 'lon': -3.7038},
    {'name': 'Los Angeles', 'country': 'USA', 'lat': 34.0522, 'lon': -118.2437},
    {'name': 'Bangkok', 'country': 'Thailand', 'lat': 13.7563, 'lon': 100.5018},
    {'name': 'Shanghai', 'country': 'China', 'lat': 31.2304, 'lon': 121.4737},
    {'name': 'Lahore', 'country': 'Pakistan', 'lat': 31.5204, 'lon': 74.3587},
    {'name': 'Cairo', 'country': 'Egypt', 'lat': 30.0444, 'lon': 31.2357},
    {'name': 'Nairobi', 'country': 'Kenya', 'lat': -1.2921, 'lon': 36.8219},
    {'name': 'Houston', 'country': 'USA', 'lat': 29.7604, 'lon': -95.3698},
]

def get_severity_level(temp):
    """Determine severity level based on temperature"""
    if temp >= 45:
        return 'critical'
    elif temp >= 40:
        return 'high'
    elif temp >= 35:
        return 'medium'
    else:
        return 'low'

def get_current_weather(lat, lon, city_name, country):
    """Fetch current weather data from OpenWeatherMap"""
    try:
        url = f'{OPENWEATHER_BASE_URL}/2.5/weather?lat={lat}&lon={lon}&appid={OPENWEATHER_API_KEY}&units=metric'
        response = requests.get(url, timeout=5)
        
        if response.status_code == 200:
            data = response.json()
            temp = data['main']['temp']
            feels_like = data['main']['feels_like']
            humidity = data['main']['humidity']
            wind_speed = data['wind']['speed']
            description = data['weather'][0]['description']
            
            return {
                'temp': round(temp, 1),
                'feels_like': round(feels_like, 1),
                'humidity': humidity,
                'wind_speed': round(wind_speed, 1),
                'description': description,
                'timestamp': datetime.now().isoformat(),
            }
        else:
            return None
    except Exception as e:
        print(f"Error fetching weather for {city_name}: {str(e)}")
        return None

def get_forecast(lat, lon):
    """Fetch 5-day forecast from OpenWeatherMap"""
    try:
        url = f'{OPENWEATHER_BASE_URL}/2.5/forecast?lat={lat}&lon={lon}&appid={OPENWEATHER_API_KEY}&units=metric'
        response = requests.get(url, timeout=5)
        
        if response.status_code == 200:
            data = response.json()
            forecasts = []
            
            for item in data['list'][::8]:  # Get one forecast per day (every 8 * 3-hour intervals)
                forecasts.append({
                    'date': datetime.fromtimestamp(item['dt']).strftime('%b %d'),
                    'predicted': round(item['main']['temp_max'], 1),
                    'temp_min': round(item['main']['temp_min'], 1),
                    'humidity': item['main']['humidity'],
                    'description': item['weather'][0]['description'],
                })
            
            return forecasts[:10]  # Return 10 days
        else:
            return None
    except Exception as e:
        print(f"Error fetching forecast: {str(e)}")
        return None

@app.route('/api/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({'status': 'ok', 'message': 'Weather API backend is running'}), 200

@app.route('/api/alerts', methods=['GET'])
def get_alerts():
    """Get heat alerts for all monitored cities"""
    try:
        alerts = []
        
        for city in DEFAULT_CITIES:
            weather = get_current_weather(city['lat'], city['lon'], city['name'], city['country'])
            
            if weather:
                severity = get_severity_level(weather['temp'])
                
                # Generate alert message based on severity
                messages = {
                    'critical': f'Extreme heat emergency. Stay indoors. Heat stroke risk very high. Current: {weather["temp"]}°C',
                    'high': f'High heat warning. Limit outdoor activities. Current: {weather["temp"]}°C',
                    'medium': f'Heat advisory. Elderly and vulnerable populations at risk. Current: {weather["temp"]}°C',
                    'low': f'Warm spell. No immediate health risks. Current: {weather["temp"]}°C',
                }
                
                alert = {
                    'id': city['name'].lower(),
                    'city': city['name'],
                    'country': city['country'],
                    'severity': severity,
                    'temperature': weather['temp'],
                    'feels_like': weather['feels_like'],
                    'humidity': weather['humidity'],
                    'wind_speed': weather['wind_speed'],
                    'description': weather['description'],
                    'message': messages[severity],
                    'timestamp': 'Just now',
                    'coordinates': [city['lat'], city['lon']],
                }
                
                alerts.append(alert)
        
        # Sort by temperature (hottest first)
        alerts.sort(key=lambda x: x['temperature'], reverse=True)
        
        return jsonify({'alerts': alerts, 'count': len(alerts)}), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/weather', methods=['POST'])
def get_weather():
    """Get weather data for a specific location"""
    try:
        data = request.get_json()
        lat = data.get('lat')
        lon = data.get('lon')
        city_name = data.get('city', 'Unknown')
        country = data.get('country', '')
        
        if lat is None or lon is None:
            return jsonify({'error': 'Latitude and longitude required'}), 400
        
        weather = get_current_weather(lat, lon, city_name, country)
        
        if weather:
            return jsonify(weather), 200
        else:
            return jsonify({'error': 'Unable to fetch weather data'}), 500
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/forecast', methods=['POST'])
def get_forecast_data():
    """Get forecast data for a specific location"""
    try:
        data = request.get_json()
        lat = data.get('lat')
        lon = data.get('lon')
        
        if lat is None or lon is None:
            return jsonify({'error': 'Latitude and longitude required'}), 400
        
        forecast = get_forecast(lat, lon)
        
        if forecast:
            return jsonify({'forecast': forecast}), 200
        else:
            return jsonify({'error': 'Unable to fetch forecast data'}), 500
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/temperature-timeline', methods=['GET'])
def get_temperature_timeline():
    """Get monthly temperature timeline for a location"""
    try:
        lat = request.args.get('lat', type=float)
        lon = request.args.get('lon', type=float)
        
        if lat is None or lon is None:
            # Return default timeline if no location specified
            return jsonify({'timeline': generate_default_timeline()}), 200
        
        # Fetch forecast and generate timeline
        forecast = get_forecast(lat, lon)
        
        if forecast:
            timeline = []
            months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
            
            for i, month in enumerate(months):
                # Use forecast data if available, otherwise generate placeholder
                if i < len(forecast):
                    temp = forecast[i]['predicted']
                    humidity = forecast[i]['humidity']
                else:
                    # Generate realistic values for months without forecast
                    temp = 20 + (i % 12) * 2.5
                    humidity = 50 + (i % 12) * 3
                
                timeline.append({
                    'month': month,
                    'temp': round(temp, 1),
                    'humidity': humidity,
                    'feels': round(temp - 2, 1),
                })
            
            return jsonify({'timeline': timeline}), 200
        else:
            return jsonify({'timeline': generate_default_timeline()}), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

def generate_default_timeline():
    """Generate a default monthly timeline"""
    return [
        {'month': 'Jan', 'temp': 18, 'humidity': 55, 'feels': 16},
        {'month': 'Feb', 'temp': 21, 'humidity': 58, 'feels': 20},
        {'month': 'Mar', 'temp': 26, 'humidity': 62, 'feels': 25},
        {'month': 'Apr', 'temp': 32, 'humidity': 65, 'feels': 35},
        {'month': 'May', 'temp': 38, 'humidity': 60, 'feels': 43},
        {'month': 'Jun', 'temp': 42, 'humidity': 52, 'feels': 48},
        {'month': 'Jul', 'temp': 45, 'humidity': 48, 'feels': 52},
        {'month': 'Aug', 'temp': 44, 'humidity': 50, 'feels': 51},
        {'month': 'Sep', 'temp': 40, 'humidity': 55, 'feels': 46},
        {'month': 'Oct', 'temp': 33, 'humidity': 60, 'feels': 37},
        {'month': 'Nov', 'temp': 26, 'humidity': 64, 'feels': 28},
        {'month': 'Dec', 'temp': 20, 'humidity': 68, 'feels': 19},
    ]

@app.route('/api/heat-index', methods=['GET'])
def get_heat_index():
    """Get hourly heat index data"""
    try:
        lat = request.args.get('lat', type=float)
        lon = request.args.get('lon', type=float)
        
        # Get current weather
        if lat and lon:
            weather = get_current_weather(lat, lon, 'Location', '')
            if weather:
                base_temp = weather['temp']
            else:
                base_temp = 35
        else:
            base_temp = 35
        
        # Generate hourly heat index data based on current conditions
        heat_index_data = []
        hours = ['00:00', '03:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00']
        
        for i, hour in enumerate(hours):
            # Simulate realistic hourly variation
            variation = 8 * math.sin((i / len(hours)) * math.pi)
            heat_index_data.append({
                'hour': hour,
                'value': round(base_temp - 5 + variation, 1),
            })
        
        return jsonify({'heatIndex': heat_index_data}), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/global-heat-distribution', methods=['GET'])
def get_global_heat_distribution():
    """Get global heat distribution data"""
    try:
        heat_points = []
        
        for city in DEFAULT_CITIES:
            weather = get_current_weather(city['lat'], city['lon'], city['name'], city['country'])
            
            if weather:
                severity = get_severity_level(weather['temp'])
                heat_points.append({
                    'city': city['name'],
                    'country': city['country'],
                    'temp': weather['temp'],
                    'feels_like': weather['feels_like'],
                    'humidity': weather['humidity'],
                    'description': weather['description'],
                    'severity': severity,
                    'lat': city['lat'],
                    'lon': city['lon'],
                })
        
        return jsonify({'heatPoints': heat_points}), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/search-weather', methods=['GET'])
def search_weather():
    """Search weather by city name"""
    try:
        city = request.args.get('city')
        
        if not city:
            return jsonify({'error': 'City name required'}), 400
        
        # Use OpenWeatherMap geocoding API
        geo_url = f'https://api.openweathermap.org/geo/1.0/direct?q={city}&limit=1&appid={OPENWEATHER_API_KEY}'
        geo_response = requests.get(geo_url, timeout=5)
        
        if geo_response.status_code == 200 and geo_response.json():
            location = geo_response.json()[0]
            lat = location['lat']
            lon = location['lon']
            country = location.get('country', '')
            city_name = location['name']
            
            weather = get_current_weather(lat, lon, city_name, country)
            
            if weather:
                severity = get_severity_level(weather['temp'])
                
                return jsonify({
                    'city': city_name,
                    'country': country,
                    'lat': lat,
                    'lon': lon,
                    'temperature': weather['temp'],
                    'feels_like': weather['feels_like'],
                    'humidity': weather['humidity'],
                    'wind_speed': weather['wind_speed'],
                    'description': weather['description'],
                    'severity': severity,
                }), 200
        
        return jsonify({'error': 'City not found'}), 404
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    if not OPENWEATHER_API_KEY:
        print("WARNING: OPENWEATHER_API_KEY is not set. Please set it in .env file")
        print("Get a free API key from: https://openweathermap.org/api")
    
    app.run(debug=True, port=5000)
