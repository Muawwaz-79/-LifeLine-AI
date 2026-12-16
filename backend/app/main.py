import json
import urllib.request

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="LifeLine AI",
    description="AI-powered disaster risk intelligence platform",
    version="0.1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "project": "LifeLine AI",
        "message": "Welcome to LifeLine AI",
        "status": "running"
    }

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "LifeLine AI Backend"
    }

@app.get("/weather/mumbai")
def mumbai_weather():
    url = (
        "https://api.open-meteo.com/v1/forecast"
        "?latitude=19.0760&longitude=72.8777"
        "&current=temperature_2m,precipitation,rain"
    )
    with urllib.request.urlopen(url, timeout=10) as response:
        data = json.loads(response.read().decode())
    current = data.get("current", {})
    return {
        "city": "Mumbai",
        "temperature_c": current.get("temperature_2m"),
        "precipitation_mm": current.get("precipitation"),
        "rain_mm": current.get("rain"),
        "time": current.get("time"),
    }

@app.get("/risk/mumbai")
def mumbai_risk():
    weather = mumbai_weather()
    rain = weather["precipitation_mm"] or 0
    if rain >= 50:
        level = "Red"
        message = "Heavy rain. Flood risk is high."
    elif rain >= 10:
        level = "Yellow"
        message = "Moderate rain. Stay alert."
    else:
        level = "Green"
        message = "No heavy rain. Risk is low."
    return {
        "city": "Mumbai",
        "rain_mm": rain,
        "risk_level": level,
        "message": message,
    }