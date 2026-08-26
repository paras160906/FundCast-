from backend.app.services.stress_test import run_stress_test_simulation

def test_stress_test_crash_protocol():
    res = run_stress_test_simulation(
        initial_savings=1200000.0,
        monthly_contribution=30000.0,
        target_amount=5000000.0,
        time_horizon_years=8,
        risk_category="Moderate",
        protocol="2008-style Crash",
        num_simulations=1000
    )
    assert res["protocol"] == "2008-style Crash"
    assert "normal_probability" in res
    assert "stressed_probability" in res
    assert res["stressed_probability"] <= res["normal_probability"]
    assert res["max_drawdown_pct"] < 0
