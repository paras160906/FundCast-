from sqlalchemy import Column, String, Float, DateTime, ForeignKey
from datetime import datetime, timezone
import uuid
from backend.app.database import Base

class GoalModel(Base):
    __tablename__ = "goals"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String, ForeignKey("users.id"), nullable=True)
    name = Column(String, nullable=False)
    target_amount = Column(Float, nullable=False)
    target_date = Column(String, nullable=False)
    current_savings = Column(Float, default=0.0)
    monthly_contribution = Column(Float, default=0.0)
    risk_category = Column(String, default="Moderate")
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
