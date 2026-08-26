import os
import numpy as np
import pandas as pd
from typing import Dict, Tuple, Any
from backend.app.services.portfolio import get_portfolio_allocation
from backend.app.services.glidepath import calculate_glidepath_allocation

# Baseline annual parameters (Equity, Debt, Gold, Cash)
DEFAULT_MEAN_RETURNS = np.array([0.12, 0.065, 0.08, 0.04])
DEFAULT_VOLATILITY = np.array([0.16, 0.05, 0.12, 0.015])

# Baseline correlation matrix
DEFAULT_CORRELATION = np.array([
    [1.00, 0.10, 0.05, 0.00],
    [0.10, 1.00, 0.20, 0.10],
    [0.05, 0.20, 1.00, 0.05],
    [0.00, 0.10, 0.05, 1.00]
])

def load_historical_parameters() -> Tuple[np.ndarray, np.ndarray]:
    """
    Loads returns data from dataset or defaults, returning monthly mean returns and monthly covariance matrix.
    """
    csv_path = os.path.join(
        os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),
        "data", "historical_returns.csv"
    )
    if os.path.exists(csv_path):
        try:
            df = pd.read_csv(csv_path, comment="#")
            cols = ["Equity", "Bond", "Gold", "Cash"]
            if all(c in df.columns for c in cols):
                annual_means = df[cols].mean().values
                annual_cov = df[cols].cov().values
                return annual_means / 12.0, annual_cov / 12.0
        except Exception:
            pass

    # Fallback default covariance
    D = np.diag(DEFAULT_VOLATILITY)
    annual_cov = D @ DEFAULT_CORRELATION @ D
    return DEFAULT_MEAN_RETURNS / 12.0, annual_cov / 12.0


def run_vectorized_monte_carlo(
    initial_savings: float,
    monthly_contribution: float,
    target_amount: float,
    time_horizon_years: int,
    risk_category: str = "Moderate",
    num_simulations: int = 10000,
    use_glidepath: bool = True
) -> Dict[str, Any]:
    """
    Executes vectorized Monte Carlo simulations over monthly compounding steps.
    NO Python loops over the simulation axis (num_simulations).
    """
    total_months = max(1, time_horizon_years * 12)
    monthly_means, monthly_cov = load_historical_parameters()

    # Get asset weights vector: [Equity, Debt, Gold, Cash]
    base_allocation = get_portfolio_allocation(risk_category)
    weights = np.array([
        base_allocation["Equity"],
        base_allocation["Debt"],
        base_allocation["Gold"],
        base_allocation["Cash"]
    ])

    # Sample asset returns tensor of shape (num_simulations, total_months, 4)
    # Fully vectorized sample generation
    asset_returns_tensor = np.random.multivariate_normal(
        mean=monthly_means,
        cov=monthly_cov,
        size=(num_simulations, total_months)
    )

    # Initialize wealth array of shape (num_simulations,)
    wealth = np.full(num_simulations, float(initial_savings))

    # Vectorized monthly compounding over timeline (loop over total_months ONLY)
    for m in range(total_months):
        elapsed_years = m / 12.0
        if use_glidepath and total_months > 12:
            current_alloc = calculate_glidepath_allocation(
                base_allocation, elapsed_years, time_horizon_years
            )
            step_weights = np.array([
                current_alloc["Equity"],
                current_alloc["Debt"],
                current_alloc["Gold"],
                current_alloc["Cash"]
            ])
        else:
            step_weights = weights

        # Vectorized monthly return across all simulations simultaneously
        monthly_returns = asset_returns_tensor[:, m, :] @ step_weights
        wealth = (wealth + monthly_contribution) * (1.0 + monthly_returns)

    # Calculate Probability of Success = successful_sims / total_sims
    successful_sims = np.sum(wealth >= target_amount)
    prob_success = float(successful_sims / num_simulations)

    # Calculate Percentiles: P10 (conservative 10th percentile / lower bound), P25, P50 (median), P75, P90 (optimistic 90th percentile / upper bound)
    p10_val = float(np.percentile(wealth, 10))
    p25_val = float(np.percentile(wealth, 25))
    p50_val = float(np.percentile(wealth, 50))
    p75_val = float(np.percentile(wealth, 75))
    p90_val = float(np.percentile(wealth, 90))

    return {
        "probability_of_success": round(prob_success, 4),
        "percentiles": {
            "p10": round(p10_val, 2),
            "p25": round(p25_val, 2),
            "p50": round(p50_val, 2),
            "p75": round(p75_val, 2),
            "p90": round(p90_val, 2),
        },
        "expected_wealth": round(p50_val, 2),
        "asset_allocation": base_allocation,
        "simulation_count": num_simulations
    }


def reverse_calculate_contribution(
    initial_savings: float,
    target_amount: float,
    time_horizon_years: int,
    target_probability: float = 0.85,
    risk_category: str = "Moderate",
    num_simulations: int = 2000
) -> Dict[str, Any]:
    """
    Reverse calculator using Binary Search to find the required monthly_contribution
    to achieve the target probability of success.
    """
    low = 0.0
    # Maximum reasonable monthly contribution bound
    high = max(10000.0, (target_amount - initial_savings) / (time_horizon_years * 12) * 3.0)

    best_contribution = high
    achieved_prob = 0.0
    iterations = 0

    for i in range(16): # 16 iterations gives precision within ~₹50
        iterations += 1
        mid = (low + high) / 2.0
        res = run_vectorized_monte_carlo(
            initial_savings=initial_savings,
            monthly_contribution=mid,
            target_amount=target_amount,
            time_horizon_years=time_horizon_years,
            risk_category=risk_category,
            num_simulations=num_simulations,
            use_glidepath=True
        )

        prob = res["probability_of_success"]
        achieved_prob = prob
        best_contribution = mid

        if prob < target_probability:
            low = mid
        else:
            high = mid
            if abs(prob - target_probability) < 0.01:
                break

    return {
        "recommended_monthly_contribution": round(best_contribution, 2),
        "achieved_probability": round(achieved_prob, 4),
        "target_probability": target_probability,
        "iterations": iterations
    }
