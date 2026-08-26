from pydantic import BaseModel, Field, field_validator
from typing import List, Dict, Optional, Any

def parse_currency(v: Any, is_target: bool = False) -> float:
    if isinstance(v, (int, float)):
        val = float(v)
        if is_target and 0 < val < 500:
            return val * 100000.0
        return val

    if isinstance(v, str):
        clean = v.strip().replace("₹", "").replace("Rs", "").replace(" ", "")
        if clean.lower().endswith(("l", "lakh", "lakhs")):
            num_str = clean.lower().replace("lakhs", "").replace("lakh", "").replace("l", "")
            return float(num_str) * 100000.0
        if clean.lower().endswith(("cr", "crore", "crores")):
            num_str = clean.lower().replace("crores", "").replace("crore", "").replace("cr", "")
            return float(num_str) * 10000000.0
        if clean.lower().endswith("k"):
            num_str = clean.lower().replace("k", "")
            return float(num_str) * 1000.0
        clean = clean.replace(",", "")
        parsed = float(clean)
        if is_target and 0 < parsed < 500:
            return parsed * 100000.0
        return parsed

    return float(v)

class SimulationRequest(BaseModel):
    initial_savings: float = Field(..., ge=0, example=1200000.0)
    monthly_contribution: float = Field(..., ge=0, example=30000.0)
    target_amount: float = Field(..., gt=0, example=5000000.0)
    time_horizon_years: int = Field(..., gt=0, le=50, example=8)
    risk_category: str = Field(default="Moderate", example="Moderate")
    num_simulations: int = Field(default=10000, gt=100, le=50000, example=10000)
    use_glidepath: bool = Field(default=True, example=True)

    @field_validator("initial_savings", "monthly_contribution", mode="before")
    @classmethod
    def validate_general_currency(cls, v: Any) -> float:
        return parse_currency(v, is_target=False)

    @field_validator("target_amount", mode="before")
    @classmethod
    def validate_target_currency(cls, v: Any) -> float:
        return parse_currency(v, is_target=True)

class PercentilesSchema(BaseModel):
    p10: float = Field(..., description="Conservative 10th percentile outcome (lower bound)")
    p25: float = Field(..., description="Lower quartile outcome")
    p50: float = Field(..., description="Median expected outcome")
    p75: float = Field(..., description="Upper quartile outcome")
    p90: float = Field(..., description="Optimistic 90th percentile outcome (upper bound)")

class SimulationResponse(BaseModel):
    simulation_id: Optional[str] = None
    probability_of_success: float = Field(..., example=0.842)
    percentiles: PercentilesSchema
    expected_wealth: float
    asset_allocation: Dict[str, float]
    simulation_count: int

class ReverseCalcRequest(BaseModel):
    initial_savings: float = Field(..., ge=0, example=1200000.0)
    target_amount: float = Field(..., gt=0, example=5000000.0)
    time_horizon_years: int = Field(..., gt=0, example=8)
    target_probability: float = Field(default=0.85, gt=0, lt=1.0, example=0.85)
    risk_category: str = Field(default="Moderate", example="Moderate")
    num_simulations: int = Field(default=2000, example=2000)

    @field_validator("initial_savings", mode="before")
    @classmethod
    def validate_savings_currency(cls, v: Any) -> float:
        return parse_currency(v, is_target=False)

    @field_validator("target_amount", mode="before")
    @classmethod
    def validate_target_currency(cls, v: Any) -> float:
        return parse_currency(v, is_target=True)

class ReverseCalcResponse(BaseModel):
    recommended_monthly_contribution: float
    achieved_probability: float
    target_probability: float
    iterations: int
