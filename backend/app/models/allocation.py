from sqlalchemy import Column, String, Float, DateTime, ForeignKey
from datetime import datetime, timezone
import uuid
from backend.app.database import Base

class AllocationModel(Base):
    __tablename__ = "allocations"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    simulation_id = Column(String, ForeignKey("simulations.id"), nullable=True)
    risk_category = Column(String, nullable=False)
    equity_weight = Column(Float, nullable=False)
    debt_weight = Column(Float, nullable=False)
    gold_weight = Column(Float, nullable=False)
    cash_weight = Column(Float, nullable=False)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
