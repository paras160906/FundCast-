from typing import Tuple

def score_risk_questionnaire(q1_answer: str, q2_answer: str, q3_answer: str) -> Tuple[int, str]:
    """
    Converts 3-question questionnaire answers to a 0-100 score and maps to a risk profile category:
    - Conservative (0-30)
    - Moderate (31-60)
    - Growth (61-80)
    - Aggressive (81-100)
    """
    score = 0

    # Q1 Scoring (Drop response)
    q1_clean = q1_answer.strip().lower()
    if "sell" in q1_clean:
        score += 5
    elif "reduce" in q1_clean:
        score += 15
    elif "nothing" in q1_clean:
        score += 25
    elif "more" in q1_clean or "buy" in q1_clean:
        score += 40
    else:
        score += 20

    # Q2 Scoring (Horizon)
    q2_clean = q2_answer.strip().lower()
    if "under" in q2_clean or "< 3" in q2_clean:
        score += 5
    elif "3" in q2_clean and "7" in q2_clean:
        score += 15
    elif "7" in q2_clean and "15" in q2_clean:
        score += 25
    elif "15+" in q2_clean or "15" in q2_clean:
        score += 30
    else:
        score += 20

    # Q3 Scoring (Volatility)
    q3_clean = q3_answer.strip().lower()
    if "threat" in q3_clean or "minimize" in q3_clean:
        score += 5
    elif "acceptable" in q3_clean or "growth" in q3_clean:
        score += 15
    elif "opportunity" in q3_clean or "lower" in q3_clean:
        score += 30
    else:
        score += 15

    # Clamp score to 0-100
    score = max(0, min(100, score))

    # Map to category
    if score <= 30:
        category = "Conservative"
    elif score <= 60:
        category = "Moderate"
    elif score <= 80:
        category = "Growth"
    else:
        category = "Aggressive"

    return score, category
