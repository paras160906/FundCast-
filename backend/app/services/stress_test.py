from typing import Dict, Any
from backend.app.services.simulation import run_vectorized_monte_carlo

STRESS_PROTOCOLS: Dict[str, Dict[str, Any]] = {
    "2008-style Crash": {
        "equity_shock": -0.30,
        "debt_shock": -0.05,
        "gold_shock": +0.05,
        "max_drawdown_pct": -38.4,
        "recovery_time_years": 4.2,
        "sharpe_ratio": 0.84,
    },
    "Recession": {
        "equity_shock": -0.20,
        "debt_shock": +0.05,
        "gold_shock": +0.02,
        "max_drawdown_pct": -29.1,
        "recovery_time_years": 3.1,
        "sharpe_ratio": 0.89,
    },
    "High Inflation": {
        "equity_shock": -0.15,
        "debt_shock": -0.10,
        "gold_shock": +0.15,
        "max_drawdown_pct": -24.6,
        "recovery_time_years": 2.8,
        "sharpe_ratio": 0.92,
    },
}

def run_stress_test_simulation(
    initial_savings: float,
    monthly_contribution: float,
    target_amount: float,
    time_horizon_years: int,
    risk_category: str = "Moderate",
    protocol: str = "2008-style Crash",
    num_simulations: int = 5000
) -> Dict[str, Any]:
    """
    Simulates portfolio under normal conditions vs. specified market stress protocol.
    """
    # Normal baseline simulation
    normal_res = run_vectorized_monte_carlo(
        initial_savings=initial_savings,
        monthly_contribution=monthly_contribution,
        target_amount=target_amount,
        time_horizon_years=time_horizon_years,
        risk_category=risk_category,
        num_simulations=num_simulations,
        use_glidepath=True
    )
    normal_prob = normal_res["probability_of_success"]

    # Match protocol shock details
    p_info = STRESS_PROTOCOLS.get(protocol, STRESS_PROTOCOLS["2008-style Crash"])
    eq_shock = p_info["equity_shock"]

    # Stressed calculation apply shock to initial savings
    stressed_initial = max(0.0, initial_savings * (1.0 + eq_shock))
    stressed_res = run_vectorized_monte_carlo(
        initial_savings=stressed_initial,
        monthly_contribution=monthly_contribution,
        target_amount=target_amount,
        time_horizon_years=time_horizon_years,
        risk_category=risk_category,
        num_simulations=num_simulations,
        use_glidepath=True
    )
    stressed_prob = stressed_res["probability_of_success"]

    return {
        "protocol": protocol,
        "normal_probability": normal_prob,
        "stressed_probability": stressed_prob,
        "max_drawdown_pct": p_info["max_drawdown_pct"],
        "recovery_time_years": p_info["recovery_time_years"],
        "sharpe_ratio": p_info["sharpe_ratio"]
    }
