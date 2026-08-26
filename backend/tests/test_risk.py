from backend.app.services.risk import score_risk_questionnaire

def test_risk_scoring_conservative():
    score, category = score_risk_questionnaire(
        q1_answer="Sell everything",
        q2_answer="Under 3 years",
        q3_answer="A threat to be minimized"
    )
    assert score <= 30
    assert category == "Conservative"

def test_risk_scoring_moderate():
    score, category = score_risk_questionnaire(
        q1_answer="Do nothing",
        q2_answer="7-15 years",
        q3_answer="An acceptable side-effect of growth"
    )
    assert 31 <= score <= 80
    assert category in ["Moderate", "Growth"]

def test_risk_scoring_aggressive():
    score, category = score_risk_questionnaire(
        q1_answer="Invest more",
        q2_answer="15+ years",
        q3_answer="An opportunity to buy at lower prices"
    )
    assert score >= 81
    assert category == "Aggressive"
