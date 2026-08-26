from fastapi import APIRouter
from backend.app.api.goals import router as goals_router
from backend.app.api.risk import router as risk_router
from backend.app.api.simulation import router as simulation_router
from backend.app.api.stress import router as stress_router

api_router = APIRouter(prefix="/api")
api_router.include_router(goals_router)
api_router.include_router(risk_router)
api_router.include_router(simulation_router)
api_router.include_router(stress_router)
