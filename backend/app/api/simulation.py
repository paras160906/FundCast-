from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from backend.app.database import get_db
from backend.app.models.simulation import SimulationModel
from backend.app.models.allocation import AllocationModel
from backend.app.schemas.simulation import (
    SimulationRequest,
    SimulationResponse,
    ReverseCalcRequest,
    ReverseCalcResponse
)
from backend.app.services.simulation import (
    run_vectorized_monte_carlo,
    reverse_calculate_contribution
)

router = APIRouter(tags=["Simulation"])

@router.post("/simulate", response_model=SimulationResponse, status_code=status.HTTP_200_OK)
def run_simulation(req: SimulationRequest, db: Session = Depends(get_db)):
    """
    POST /api/simulate - Runs vectorized Monte Carlo simulation and persists summary & allocation records to DB.
    """
    result = run_vectorized_monte_carlo(
        initial_savings=req.initial_savings,
        monthly_contribution=req.monthly_contribution,
        target_amount=req.target_amount,
        time_horizon_years=req.time_horizon_years,
        risk_category=req.risk_category,
        num_simulations=req.num_simulations,
        use_glidepath=req.use_glidepath
    )

    percentiles = result["percentiles"]
    alloc = result["asset_allocation"]

    # Persist Simulation Summary record to DB
    db_sim = SimulationModel(
        initial_savings=req.initial_savings,
        monthly_contribution=req.monthly_contribution,
        target_amount=req.target_amount,
        time_horizon_years=req.time_horizon_years,
        risk_category=req.risk_category,
        probability_of_success=result["probability_of_success"],
        p10=percentiles["p10"],
        p25=percentiles["p25"],
        p50=percentiles["p50"],
        p75=percentiles["p75"],
        p90=percentiles["p90"],
        expected_wealth=result["expected_wealth"],
        num_simulations=req.num_simulations,
        use_glidepath=req.use_glidepath
    )
    db.add(db_sim)
    db.commit()
    db.refresh(db_sim)

    # Persist Allocation Summary record to DB
    db_alloc = AllocationModel(
        simulation_id=db_sim.id,
        risk_category=req.risk_category,
        equity_weight=alloc.get("Equity", 0.0),
        debt_weight=alloc.get("Debt", 0.0),
        gold_weight=alloc.get("Gold", 0.0),
        cash_weight=alloc.get("Cash", 0.0)
    )
    db.add(db_alloc)
    db.commit()

    result["simulation_id"] = db_sim.id
    return result

@router.post("/reverse-calculate", response_model=ReverseCalcResponse, status_code=status.HTTP_200_OK)
def run_reverse_calculate(req: ReverseCalcRequest):
    """
    POST /api/reverse-calculate - Binary search for required monthly SIP to achieve target probability.
    """
    result = reverse_calculate_contribution(
        initial_savings=req.initial_savings,
        target_amount=req.target_amount,
        time_horizon_years=req.time_horizon_years,
        target_probability=req.target_probability,
        risk_category=req.risk_category,
        num_simulations=req.num_simulations
    )
    return result
