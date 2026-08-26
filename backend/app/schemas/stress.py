from pydantic import BaseModel, Field

class StressTestRequest(BaseModel):
    initial_savings: float = Field(..., ge=0, example=1200000.0)
    monthly_contribution: float = Field(..., ge=0, example=30000.0)
    target_amount: float = Field(..., gt=0, example=5000000.0)
    time_horizon_years: int = Field(..., gt=0, example=8)
    risk_category: str = Field(default="Moderate", example="Moderate")
    protocol: str = Field(..., example="2008-style Crash", description="Protocol: '2008-style Crash', 'Recession', 'High Inflation'")
    num_simulations: int = Field(default=5000, example=5000)

class StressTestResponse(BaseModel):
    protocol: str
    normal_probability: float
    stressed_probability: float
    max_drawdown_pct: float
    recovery_time_years: float
    sharpe_ratio: float
