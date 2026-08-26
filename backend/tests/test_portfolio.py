from backend.app.services.portfolio import get_portfolio_allocation

def test_portfolio_allocation_conservative():
    alloc = get_portfolio_allocation("Conservative")
    assert alloc["Equity"] == 0.20
    assert alloc["Debt"] == 0.60
    assert alloc["Gold"] == 0.15
    assert alloc["Cash"] == 0.05
    assert sum(alloc.values()) == 1.0

def test_portfolio_allocation_aggressive():
    alloc = get_portfolio_allocation("Aggressive")
    assert alloc["Equity"] == 0.85
    assert alloc["Debt"] == 0.10
    assert alloc["Gold"] == 0.05
    assert alloc["Cash"] == 0.00
    assert sum(alloc.values()) == 1.0
