from pydantic import BaseModel, Field, field_validator
from typing import Optional, Any
from datetime import datetime
from backend.app.schemas.simulation import parse_currency

class GoalCreate(BaseModel):
    name: str = Field(..., example="Retirement")
    target_amount: float = Field(..., gt=0, example=5000000.0)
    target_date: str = Field(..., example="2032-12-31")
    current_savings: float = Field(default=0.0, ge=0, example=1200000.0)
    monthly_contribution: float = Field(default=0.0, ge=0, example=30000.0)
    risk_category: Optional[str] = Field(default="Moderate", example="Moderate")

    @field_validator("current_savings", "monthly_contribution", mode="before")
    @classmethod
    def validate_general_currency(cls, v: Any) -> float:
        return parse_currency(v, is_target=False)

    @field_validator("target_amount", mode="before")
    @classmethod
    def validate_target_currency(cls, v: Any) -> float:
        return parse_currency(v, is_target=True)

class GoalResponse(GoalCreate):
    id: str
    created_at: datetime

    class Config:
        from_attributes = True
