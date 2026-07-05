# Weather Application - Real-Time Integration Guide

This guide will help you set up the complete real-time weather system for your application.

## System Overview

The application now consists of:
- **Frontend**: React/TypeScript running on `localhost:5173` (Vite)
- **Backend**: Flask API running on `localhost:5000` that fetches real-time weather data from OpenWeatherMap

## Step 1: Get OpenWeatherMap API Key

1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Click "Sign Up" and create a free account
3. Verify your email
4. Go to "API keys" in your account
5. Copy your API key (it should be a long string of characters)
6. **Keep this key safe** - you'll need it in the next step

## Step 2: Set Up the Backend

### 2.1 Navigate to Backend Directory
```bash
cd backend
```

### 2.2 Create Virtual Environment (Optional but Recommended)

**Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```




### 2.3 Install Dependencies
```bash
pip install -r requirements.txt
```






### 2.5 Start the Backend Server
```bash
python app.py
```

You should see output like:
```
 * Running on http://127.0.0.1:5000
 * Debug mode: on
```

**Keep this terminal open** - the backend must be running for the frontend to work.

## Step 3: Run the Frontend

### 3.1 Open a New Terminal
Open a **new terminal window** (keep the backend running in the previous one).

### 3.2 Navigate to Project Root
```bash
cd path/to/project
```

### 3.3 Install Frontend Dependencies (if not already done)
```bash
npm install
```

### 3.4 Start the Development Server
```bash
npm run dev
```

The frontend will start on `http://localhost:5173`

## Step 4: Verify Everything is Working

1. Open your browser and go to `http://localhost:5173`
2. You should see the dashboard with real-time weather data
3. Navigate through the pages:
   - **Dashboard**: Shows real-time temperature timelines and heat index
   - **Heatwave Alerts**: Lists real-time alerts for major cities worldwide
   - **Heat Map**: Shows global heat distribution with real-time data
   - **Predictions**: Shows 10-day temperature forecasts

## Real-Time Data Features

### Current Implementation
The application now fetches real-time data for these major cities:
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

### How to Add More Cities

Edit `backend/app.py` and modify the `DEFAULT_CITIES` list:

```python
DEFAULT_CITIES = [
    {'name': 'Your City', 'country': 'Your Country', 'lat': latitude, 'lon': longitude},
    # ... add more cities
]
```

### Data Refresh Intervals
- **Dashboard**: Refreshes every 5 minutes
- **Heatwave Alerts**: Refreshes every 2 minutes
- **Heat Map**: Refreshes every 5 minutes
- **Predictions**: Loaded once on page load

## API Endpoints

The backend provides the following endpoints (all used by the frontend):

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/alerts` | GET | Get real-time heat alerts for all monitored cities |
| `/api/weather` | POST | Get current weather for a specific location |
| `/api/forecast` | POST | Get 10-day forecast for a location |
| `/api/temperature-timeline` | GET | Get monthly temperature trends |
| `/api/heat-index` | GET | Get hourly heat index data |
| `/api/global-heat-distribution` | GET | Get heat distribution across all monitored cities |
| `/api/search-weather` | GET | Search weather for any city worldwide |
| `/api/health` | GET | Check if API is running |

## Troubleshooting

### Problem: "Failed to fetch alerts" or connection errors

**Solution:**
1. Make sure the backend is running (`python app.py` is still active)
2. Check if port 5000 is not blocked by firewall
3. Try accessing `http://localhost:5000/api/health` in your browser
4. Check backend terminal for error messages

### Problem: "No data displaying" or empty lists

**Solution:**
1. Verify your OpenWeatherMap API key is correct in `.env`
2. Check if your API key is activated (check your email)
3. Check backend logs for API error messages
4. Ensure you have internet connection
5. OpenWeatherMap API rate limit (free tier: 60 calls/min) might be exceeded

### Problem: "Missing modules" or "pip install fails"

**Solution:**
1. Make sure Python 3.7+ is installed: `python --version`
2. Try upgrading pip: `pip install --upgrade pip`
3. Install in virtual environment (recommended)
4. Delete `venv` folder and try again

### Problem: Port already in use

**Solution:**
- Backend (5000): `pip install flask-cors` and check if another Flask app is running
- Frontend (5173): The terminal will suggest an alternative port, or kill the process using port 5173

## API Key Best Practices

1. **Never commit `.env` file** to version control - it contains sensitive data
2. **Keep your API key private** - don't share it in public repositories
3. **Monitor your API usage** at OpenWeatherMap dashboard to avoid unexpected costs
4. **Use environment variables** in production instead of hardcoding keys

## Production Deployment

For production:
1. Create `.env.production` with your production API key
2. Set `FLASK_ENV=production` and `FLASK_DEBUG=False`
3. Use a production WSGI server (Gunicorn, uWSGI) instead of Flask's dev server
4. Enable CORS only for your domain
5. Consider using API rate limiting and caching

## Support & Resources

- **OpenWeatherMap API Docs**: https://openweathermap.org/api
- **Flask Documentation**: https://flask.palletsprojects.com/
- **React Documentation**: https://react.dev/
- **Vite Documentation**: https://vitejs.dev/

## Next Steps

1. ✅ Get API key
2. ✅ Set up backend
3. ✅ Start frontend
4. ✅ Verify real-time data
5. 📝 Customize cities and data points as needed
6. 🚀 Deploy to production (when ready)

## Summary

Your weather application now displays:
- ✅ Real-time temperature data for major cities worldwide
- ✅ Live heatwave alerts with actual weather conditions
- ✅ Global heat map with real-time data
- ✅ 10-day temperature forecasts
- ✅ Hourly heat index variations

All data is fetched directly from OpenWeatherMap API and updates automatically at configured intervals.
