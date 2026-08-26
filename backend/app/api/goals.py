from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from backend.app.database import get_db
from backend.app.models.goal import GoalModel
from backend.app.schemas.goal import GoalCreate, GoalResponse

router = APIRouter(prefix="/goals", tags=["Goals"])

@router.post("", response_model=GoalResponse, status_code=status.HTTP_201_CREATED)
def create_goal(goal_in: GoalCreate, db: Session = Depends(get_db)):
    """
    POST /api/goals - Creates a new financial goal definition.
    """
    db_goal = GoalModel(
        name=goal_in.name,
        target_amount=goal_in.target_amount,
        target_date=goal_in.target_date,
        current_savings=goal_in.current_savings,
        monthly_contribution=goal_in.monthly_contribution,
        risk_category=goal_in.risk_category or "Moderate"
    )
    db.add(db_goal)
    db.commit()
    db.refresh(db_goal)
    return db_goal

@router.get("/{goal_id}", response_model=GoalResponse)
def get_goal(goal_id: str, db: Session = Depends(get_db)):
    """
    GET /api/goals/{id} - Fetches a goal by ID.
    """
    db_goal = db.query(GoalModel).filter(GoalModel.id == goal_id).first()
    if not db_goal:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Goal with id '{goal_id}' not found."
        )
    return db_goal
