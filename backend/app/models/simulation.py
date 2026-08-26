from sqlalchemy import Column, String, Float, Integer, Boolean, DateTime, ForeignKey
from datetime import datetime, timezone
import uuid
from backend.app.database import Base

class SimulationModel(Base):
    __tablename__ = "simulations"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    goal_id = Column(String, ForeignKey("goals.id"), nullable=True)
    initial_savings = Column(Float, nullable=False)
    monthly_contribution = Column(Float, nullable=False)
    target_amount = Column(Float, nullable=False)
    time_horizon_years = Column(Integer, nullable=False)
    risk_category = Column(String, nullable=False)

    # Simulation summary readouts (NOT raw 10k paths)
    probability_of_success = Column(Float, nullable=False)
    p10 = Column(Float, nullable=False)
    p25 = Column(Float, nullable=False)
    p50 = Column(Float, nullable=False)
    p75 = Column(Float, nullable=False)
    p90 = Column(Float, nullable=False)
    expected_wealth = Column(Float, nullable=False)
    num_simulations = Column(Integer, default=10000)
    use_glidepath = Column(Boolean, default=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
