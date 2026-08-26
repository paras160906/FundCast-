from pydantic import BaseModel, Field
from datetime import datetime

class RiskQuestionnaireRequest(BaseModel):
    q1_answer: str = Field(..., description="Action during 20% market drop", example="Do nothing")
    q2_answer: str = Field(..., description="Investment horizon", example="7-15 years")
    q3_answer: str = Field(..., description="Volatility perspective", example="An acceptable side-effect of growth")

class RiskProfileResponse(BaseModel):
    id: str
    q1_answer: str
    q2_answer: str
    q3_answer: str
    score: int
    category: str
    created_at: datetime

    class Config:
        from_attributes = True
