from backend.app.services.simulation import (
    run_vectorized_monte_carlo,
    reverse_calculate_contribution
)
from backend.app.schemas.simulation import SimulationRequest
from backend.app.schemas.goal import GoalCreate

def test_vectorized_monte_carlo_output():
    res = run_vectorized_monte_carlo(
        initial_savings=1200000.0,
        monthly_contribution=30000.0,
        target_amount=5000000.0,
        time_horizon_years=8,
        risk_category="Moderate",
        num_simulations=1000
    )
    assert "probability_of_success" in res
    assert 0.0 <= res["probability_of_success"] <= 1.0
    assert "percentiles" in res
    percentiles = res["percentiles"]

    # REGRESSION ASSERTION: p10 (conservative lower bound) <= p25 <= p50 (median) <= p75 <= p90 (optimistic upper bound)
    assert percentiles["p10"] <= percentiles["p25"] <= percentiles["p50"] <= percentiles["p75"] <= percentiles["p90"]
    assert res["simulation_count"] == 1000

def test_percentile_ordering_regression():
    res = run_vectorized_monte_carlo(
        initial_savings=1200000.0,
        monthly_contribution=30000.0,
        target_amount=5000000.0,
        time_horizon_years=8,
        risk_category="Moderate",
        num_simulations=2000
    )
    p = res["percentiles"]
    # P10 must strictly be the lower bound and P90 the upper bound
    assert p["p10"] <= p["p50"]
    assert p["p50"] <= p["p90"]

def test_reverse_calculate_contribution():
    res = reverse_calculate_contribution(
        initial_savings=1200000.0,
        target_amount=5000000.0,
        time_horizon_years=8,
        target_probability=0.85,
        risk_category="Moderate",
        num_simulations=1000
    )
    assert "recommended_monthly_contribution" in res
    assert res["recommended_monthly_contribution"] > 0
    assert res["achieved_probability"] >= 0.80

def test_formatted_goal_amount_payload_e2e_assertion():
    # E2E Payload Assertion: target_amount 5000000 or "₹50,00,000" or "50L" parses as 5000000.0, NOT 50234
    test_cases = [
        ("₹50,00,000", 5000000.0),
        ("5000000", 5000000.0),
        ("50L", 5000000.0),
        ("50 Lakhs", 5000000.0),
        ("50", 5000000.0),
    ]

    for input_val, expected in test_cases:
        sim_req = SimulationRequest(
            initial_savings="12,00,000",
            monthly_contribution="30,000",
            target_amount=input_val,
            time_horizon_years=6
        )
        assert sim_req.target_amount == expected, f"Failed for {input_val}: expected {expected}, got {sim_req.target_amount}"
        assert sim_req.target_amount != 50234, "target_amount was truncated to 50234!"

        goal_req = GoalCreate(
            name="Retirement Objective",
            target_amount=input_val,
            target_date="2032-12-31",
            current_savings="12,00,000",
            monthly_contribution="30,000"
        )
        assert goal_req.target_amount == expected, f"Failed for {input_val}: expected {expected}, got {goal_req.target_amount}"
        assert goal_req.target_amount != 50234, "target_amount was truncated to 50234!"
