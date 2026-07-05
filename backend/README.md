# Weather API Backend

This is a Flask-based backend server that provides real-time weather data from OpenWeatherMap API.

## Setup Instructions

### 1. Get an OpenWeatherMap API Key

1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Generate an API key from your account dashboard
4. The free tier gives you access to:
   - Current weather data
   - 5-day/3-hour forecast
   - Weather alerts

### 2. Install Dependencies

```bash
pip install -r requirements.txt
```

### 3. Create .env File

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Edit `.env` and add your OpenWeatherMap API key:
```
OPENWEATHER_API_KEY=your_api_key_here
FLASK_ENV=development
FLASK_DEBUG=True
```

### 4. Run the Backend Server

```bash
python app.py
```

The server will start on `http://localhost:5000`

## API Endpoints

### Get Current Weather Alerts
```
GET /api/alerts
```
Returns heat alerts for all monitored cities with real-time temperature data.

### Get Current Weather for Location
```
POST /api/weather
Content-Type: application/json

{
  "lat": 28.6139,
  "lon": 77.2090,
  "city": "Delhi",
  "country": "India"
}
```

### Get 10-Day Forecast
```
POST /api/forecast
Content-Type: application/json

{
  "lat": 28.6139,
  "lon": 77.2090
}
```

### Get Temperature Timeline
```
GET /api/temperature-timeline?lat=28.6139&lon=77.2090
```

### Get Hourly Heat Index
```
GET /api/heat-index?lat=28.6139&lon=77.2090
```

### Get Global Heat Distribution
```
GET /api/global-heat-distribution
```

### Search Weather by City Name
```
GET /api/search-weather?city=Delhi
```

### Health Check
```
GET /api/health
```

## Monitored Cities (Default)

The API monitors these cities for heat alerts:
- Delhi, India
- Baghdad, Iraq
- Phoenix, USA
- Karachi, Pakistan
- Riyadh, Saudi Arabia
- Athens, Greece
- Madrid, Spain
- Los Angeles, USA
- Bangkok, Thailand
- Shanghai, China
- Lahore, Pakistan
- Cairo, Egypt
- Nairobi, Kenya
- Houston, USA

You can modify the `DEFAULT_CITIES` list in `app.py` to add or remove cities.

## Data Refresh

- Frontend automatically refreshes data every 5 minutes
- All data is real-time from OpenWeatherMap API
- No caching is applied to ensure always current data

## Notes

- The free tier of OpenWeatherMap API has rate limits (60 calls/minute)
- The backend filters out unavailable data gracefully
- CORS is enabled for localhost:5173 (frontend server)

## Troubleshooting

### "Missing API Key" Error
Make sure you've created `.env` file with your OpenWeatherMap API key.

### "Connection Refused" Error
Make sure the backend is running on port 5000 and the frontend is configured to use `http://localhost:5000`.

### No Data Displayed
1. Check if your API key is valid
2. Check if you have internet connection
3. Check backend logs for errors
4. Verify rate limits aren't exceeded
