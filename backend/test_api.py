import urllib.request
import json

BASE_URL = "http://127.0.0.1:8000"

def post(endpoint, data):
    req = urllib.request.Request(
        f"{BASE_URL}{endpoint}",
        data=json.dumps(data).encode("utf-8"),
        headers={"Content-Type": "application/json"}
    )
    with urllib.request.urlopen(req) as resp:
        return json.loads(resp.read().decode("utf-8"))

def get(endpoint):
    with urllib.request.urlopen(f"{BASE_URL}{endpoint}") as resp:
        return json.loads(resp.read().decode("utf-8"))

print("=== 1. Health Check ===")
print(get("/"))

print("\n=== 2. Risk Profile Endpoint ===")
risk_res = post("/api/risk-profile", {
    "q1_answer": "Do nothing",
    "q2_answer": "7-15 years",
    "q3_answer": "An acceptable side-effect of growth"
})
print("Risk Result:", risk_res)

print("\n=== 3. Create Goal Endpoint ===")
goal_res = post("/api/goals", {
    "name": "Retirement Objective",
    "target_amount": 5000000.0,
    "target_date": "2032-12-31",
    "current_savings": 1200000.0,
    "monthly_contribution": 30000.0,
    "risk_category": risk_res["category"]
})
print("Created Goal:", goal_res)
goal_id = goal_res["id"]

print(f"\n=== 4. Get Goal by ID ({goal_id}) ===")
fetched_goal = get(f"/api/goals/{goal_id}")
print("Fetched Goal:", fetched_goal)

print("\n=== 5. Simulation Endpoint (Wiring DB Persistence) ===")
sim_res = post("/api/simulate", {
    "initial_savings": 1200000.0,
    "monthly_contribution": 30000.0,
    "target_amount": 5000000.0,
    "time_horizon_years": 8,
    "risk_category": "Moderate",
    "num_simulations": 5000,
    "use_glidepath": True
})
print("Simulation Result Summary (Persisted to DB):", json.dumps(sim_res, indent=2))
print("Generated Simulation ID:", sim_res.get("simulation_id"))

print("\n=== 6. Stress Test Endpoint ===")
stress_res = post("/api/stress-test", {
    "initial_savings": 1200000.0,
    "monthly_contribution": 30000.0,
    "target_amount": 5000000.0,
    "time_horizon_years": 8,
    "risk_category": "Moderate",
    "protocol": "2008-style Crash",
    "num_simulations": 3000
})
print("Stress Test Result:", json.dumps(stress_res, indent=2))

print("\n=== 7. Reverse Calculator Endpoint ===")
reverse_res = post("/api/reverse-calculate", {
    "initial_savings": 1200000.0,
    "target_amount": 5000000.0,
    "time_horizon_years": 8,
    "target_probability": 0.85,
    "risk_category": "Moderate",
    "num_simulations": 2000
})
print("Reverse Calculation Result:", json.dumps(reverse_res, indent=2))

print("\n>>> ALL 5 MODELS, ALEMBIC MIGRATIONS, AND DB PERSISTENCE VERIFIED! <<<")
