from typing import Dict

def calculate_glidepath_allocation(
    initial_allocation: Dict[str, float],
    elapsed_years: float,
    total_years: float,
    reduction_rate: float = 0.20
) -> Dict[str, float]:
    """
    Dynamic asset allocation glidepath function:
    equity_weight = initial_equity - reduction_rate * progress
    where progress = elapsed_years / total_years (clamped between 0.0 and 1.0).

    The equity weight reduction is reallocated into Debt/Cash to de-risk portfolio over time.
    """
    if total_years <= 0:
        return initial_allocation.copy()

    progress = min(1.0, max(0.0, elapsed_years / total_years))
    initial_equity = initial_allocation.get("Equity", 0.50)
    
    # Calculate reduced equity weight
    new_equity = max(0.10, initial_equity - (reduction_rate * progress))
    equity_delta = initial_equity - new_equity

    adjusted = initial_allocation.copy()
    adjusted["Equity"] = new_equity
    
    # Reallocate reduced equity proportion primarily to Debt
    adjusted["Debt"] = adjusted.get("Debt", 0.35) + (equity_delta * 0.8)
    adjusted["Cash"] = adjusted.get("Cash", 0.05) + (equity_delta * 0.2)

    # Normalize weights so sum = 1.0
    total_weight = sum(adjusted.values())
    if total_weight > 0:
        for k in adjusted:
            adjusted[k] /= total_weight

    return adjusted
