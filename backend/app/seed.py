import os
import sys
from datetime import datetime, timezone

# Add root directory to sys.path
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))

from backend.app.database import SessionLocal, Base, engine
from backend.app.models import (
    UserModel,
    GoalModel,
    RiskProfileModel,
    SimulationModel,
    AllocationModel
)

def seed_database():
    print(">>> Seeding FundCast Database...")

    # Ensure tables exist
    Base.metadata.create_all(bind=engine)

    db = SessionLocal()
    try:
        # Check if demo user already exists
        existing_user = db.query(UserModel).filter_by(email="demo@fundcast.io").first()
        if existing_user:
            print(">>> Demo data already seeded.")
            return

        # 1. Create Demo User
        user = UserModel(email="demo@fundcast.io")
        db.add(user)
        db.commit()
        db.refresh(user)

        # 2. Create Demo Goal
        goal = GoalModel(
            user_id=user.id,
            name="Retirement Objective",
            target_amount=5000000.0,
            target_date="2032-12-31",
            current_savings=1200000.0,
            monthly_contribution=30000.0,
            risk_category="Growth"
        )
        db.add(goal)
        db.commit()
        db.refresh(goal)

        # 3. Create Risk Profile
        risk = RiskProfileModel(
            user_id=user.id,
            q1_answer="Do nothing",
            q2_answer="7-15 years",
            q3_answer="An acceptable side-effect of growth",
            score=65,
            category="Growth"
        )
        db.add(risk)

        # 4. Create Simulation Summary
        sim = SimulationModel(
            goal_id=goal.id,
            initial_savings=1200000.0,
            monthly_contribution=30000.0,
            target_amount=5000000.0,
            time_horizon_years=8,
            risk_category="Growth",
            probability_of_success=0.9966,
            p10=7340397.3,
            p25=6920973.58,
            p50=6505110.96,
            p75=6077231.77,
            p90=5736057.39,
            expected_wealth=6505110.96,
            num_simulations=10000,
            use_glidepath=True
        )
        db.add(sim)
        db.commit()
        db.refresh(sim)

        # 5. Create Allocation Weights
        alloc = AllocationModel(
            simulation_id=sim.id,
            risk_category="Growth",
            equity_weight=0.70,
            debt_weight=0.20,
            gold_weight=0.05,
            cash_weight=0.05
        )
        db.add(alloc)
        db.commit()

        print(f">>> Successfully seeded Demo User ({user.email}) & Goal '{goal.name}' (ID: {goal.id}).")
    finally:
        db.close()

if __name__ == "__main__":
    seed_database()
