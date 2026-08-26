from typing import Dict

PORTFOLIO_ALLOCATIONS: Dict[str, Dict[str, float]] = {
    "Conservative": {
        "Equity": 0.20,
        "Debt": 0.60,
        "Gold": 0.15,
        "Cash": 0.05,
    },
    "Moderate": {
        "Equity": 0.50,
        "Debt": 0.35,
        "Gold": 0.10,
        "Cash": 0.05,
    },
    "Growth": {
        "Equity": 0.70,
        "Debt": 0.20,
        "Gold": 0.05,
        "Cash": 0.05,
    },
    "Aggressive": {
        "Equity": 0.85,
        "Debt": 0.10,
        "Gold": 0.05,
        "Cash": 0.00,
    },
}

def get_portfolio_allocation(category: str) -> Dict[str, float]:
    """
    Returns asset allocation dict for given risk profile category.
    Defaults to Moderate if category is unknown.
    """
    normalized = category.strip().capitalize()
    return PORTFOLIO_ALLOCATIONS.get(normalized, PORTFOLIO_ALLOCATIONS["Moderate"])
