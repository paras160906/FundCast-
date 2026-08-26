from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.app.database import engine, Base
from backend.app.api.router import api_router

# Initialize Database Tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="FundCast Precision Instrument API",
    description="Backend services for Monte Carlo wealth projection, risk scoring, glidepaths, and stress testing.",
    version="1.0.0"
)

# Enable CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router)

@app.get("/")
def health_check():
    return {
        "status": "online",
        "service": "FundCast FastAPI Backend",
        "version": "1.0.0",
        "docs": "/docs"
    }
