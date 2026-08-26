from backend.app.services.portfolio import get_portfolio_allocation
from backend.app.services.glidepath import calculate_glidepath_allocation

def test_glidepath_start():
    initial_alloc = get_portfolio_allocation("Moderate")
    # At start of investment (elapsed_years=0), allocation matches initial equity
    alloc = calculate_glidepath_allocation(initial_alloc, elapsed_years=0, total_years=10)
    assert alloc["Equity"] == 0.50

def test_glidepath_end():
    initial_alloc = get_portfolio_allocation("Moderate")
    # At end of investment horizon (elapsed_years=10), equity is reduced safely
    alloc = calculate_glidepath_allocation(initial_alloc, elapsed_years=10, total_years=10)
    assert alloc["Equity"] < 0.50
    assert sum(alloc.values()) == 1.0
