from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from backend.app.database import get_db
from backend.app.models.risk import RiskProfileModel
from backend.app.schemas.risk import RiskQuestionnaireRequest, RiskProfileResponse
from backend.app.services.risk import score_risk_questionnaire

router = APIRouter(prefix="/risk-profile", tags=["Risk Profile"])

@router.post("", response_model=RiskProfileResponse, status_code=status.HTTP_201_CREATED)
def submit_risk_questionnaire(
    req: RiskQuestionnaireRequest,
    db: Session = Depends(get_db)
):
    """
    POST /api/risk-profile - Converts 3 questionnaire answers to 0-100 score and risk category.
    """
    score, category = score_risk_questionnaire(req.q1_answer, req.q2_answer, req.q3_answer)

    db_risk = RiskProfileModel(
        q1_answer=req.q1_answer,
        q2_answer=req.q2_answer,
        q3_answer=req.q3_answer,
        score=score,
        category=category
    )
    db.add(db_risk)
    db.commit()
    db.refresh(db_risk)
    return db_risk
