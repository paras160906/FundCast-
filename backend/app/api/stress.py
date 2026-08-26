from fastapi import APIRouter, status
from backend.app.schemas.stress import StressTestRequest, StressTestResponse
from backend.app.services.stress_test import run_stress_test_simulation

router = APIRouter(prefix="/stress-test", tags=["Stress Test"])

@router.post("", response_model=StressTestResponse, status_code=status.HTTP_200_OK)
def run_stress_test(req: StressTestRequest):
    """
    POST /api/stress-test - Evaluates goal success under historic crash / recession / inflation protocols.
    """
    result = run_stress_test_simulation(
        initial_savings=req.initial_savings,
        monthly_contribution=req.monthly_contribution,
        target_amount=req.target_amount,
        time_horizon_years=req.time_horizon_years,
        risk_category=req.risk_category,
        protocol=req.protocol,
        num_simulations=req.num_simulations
    )
    return result
