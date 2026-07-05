# Quick Start Guide - Real-Time Weather Application

## 🚀 Quick Setup (5 minutes)

### 1. Get Your API Key (2 min)
- Go to https://openweathermap.org/api
- Sign up (free tier is fine)
- Copy your API key from the API keys page

### 2. Set Up Backend (2 min)
```bash
cd backend
cp .env.example .env
# Edit .env and paste your API key
pip install -r requirements.txt
python app.py
```
Keep this terminal open ✅

### 3. Start Frontend (1 min)
```bash
# Open a NEW terminal window
npm install
npm run dev
```

### 4. View Your App
Open: http://localhost:5173 in your browser ✅

## ✨ What You'll See

- **Dashboard**: Real-time temperature, humidity, wind speed from 14 major cities
- **Heatwave Alerts**: Live alerts for dangerous heat conditions
- **Heat Map**: Global visualization of current temperatures
- **Predictions**: 10-day temperature forecast

## 📊 Real-Time Data Features

All data updates automatically:
- Dashboard: Every 5 minutes
- Alerts: Every 2 minutes  
- Heat Map: Every 5 minutes

## 🔧 Important Files

### Backend
- `backend/app.py` - Main Flask server
- `backend/.env` - Your API key goes here
- `backend/requirements.txt` - Python dependencies

### Frontend
- `src/services/weatherApi.ts` - API client
- `src/pages/Dashboard.tsx` - Uses real-time data
- `src/pages/HeatwaveAlerts.tsx` - Uses real-time data
- `src/pages/HeatMapPage.tsx` - Uses real-time data
- `src/pages/PredictionPage.tsx` - Uses real-time data

## ❌ Troubleshooting

| Problem | Solution |
|---------|----------|
| "Connection refused" | Make sure backend is running (`python app.py`) |
| "No data showing" | Check API key in `.env` file |
| "Module not found" | Run `pip install -r requirements.txt` |
| "Port already in use" | Change port or kill existing process |

## 🌍 Monitored Cities (14 total)

Asia:
- Delhi, India
- Baghdad, Iraq
- Karachi, Pakistan
- Riyadh, Saudi Arabia
- Bangkok, Thailand
- Shanghai, China
- Lahore, Pakistan
- Cairo, Egypt

Americas:
- Phoenix, USA
- Los Angeles, USA
- Houston, USA

Europe:
- Athens, Greece
- Madrid, Spain

Africa:
- Nairobi, Kenya

## 📝 Add More Cities

Edit `backend/app.py` line ~20:
```python
DEFAULT_CITIES = [
    {'name': 'New York', 'country': 'USA', 'lat': 40.7128, 'lon': -74.0060},
    # ... add more
]
```

Then restart backend.

## 🔑 API Endpoints (For Reference)

```
GET  /api/alerts                      # Real-time heat alerts
GET  /api/global-heat-distribution    # Global temperature data
POST /api/weather                     # Current weather
POST /api/forecast                    # 10-day forecast
GET  /api/search-weather?city=Delhi   # Search any city
```

## ⚙️ How It Works

1. **Frontend** (React) sends request to **Backend** (Flask)
2. **Backend** calls **OpenWeatherMap API** for real data
3. **Backend** returns data to **Frontend**
4. **Frontend** displays in beautiful charts and maps

```
Browser → Flask Backend → OpenWeatherMap API
   ↑                           ↓
   └──── Returns Data ─────────┘
```

## 🔒 Security Notes

✅ API key stored in `.env` (not in code)
✅ Add `.env` to `.gitignore` before committing
✅ Don't share your API key publicly

## 📱 What's Real-Time

- Temperature: Updated every 10-30 minutes by OpenWeatherMap
- Humidity: Real-time
- Wind Speed: Real-time
- Alerts: Generated based on current conditions
- Forecasts: 10-day predictions

## 🎯 Next Steps

1. ✅ Set up backend
2. ✅ Start frontend  
3. ✅ Verify data loads
4. 🔄 Add more cities if needed
5. 📊 Customize data refresh intervals
6. 🚀 Deploy when ready

## 📚 Full Documentation

See detailed guides:
- `SETUP_GUIDE.md` - Complete setup instructions
- `IMPLEMENTATION_SUMMARY.md` - Technical details
- `backend/README.md` - Backend API documentation

## 🆘 Still Having Issues?

1. Check backend logs (terminal where you ran `python app.py`)
2. Verify API key is valid at OpenWeatherMap dashboard
3. Try accessing http://localhost:5000/api/health in browser
4. Check for typos in `.env` file
5. Ensure Python 3.7+ is installed: `python --version`

## 🎉 Success Indicators

✅ Backend starts without errors
✅ Frontend loads at localhost:5173
✅ Data appears in Dashboard
✅ Alerts show real cities
✅ Heat map shows actual temperatures
✅ Console has no errors

That's it! Your app is now showing real-time weather data. 🌡️
