
from fastapi import FastAPI

app = FastAPI(
    title="LifeLine AI",
    description="AI-powered disaster risk intelligence platform",
    version="0.1.0"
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