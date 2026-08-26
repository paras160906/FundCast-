# FundCast - Quant-Precision Financial Instrument

FundCast is a institutional-grade financial modeling instrument built with Next.js 14, TypeScript, Tailwind CSS, shadcn/ui, Recharts, and FastAPI. It provides vectorized Monte Carlo simulation, dynamic glidepath de-risking, stress testing under historical crash shocks, and a binary search reverse SIP calculator.

---

## Technical Stack & Architecture

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS, shadcn/ui, Recharts, Framer Motion, Zustand, TanStack Query.
- **Backend**: FastAPI, Python 3.13, NumPy (vectorized Monte Carlo), Pandas, SQLAlchemy, Alembic.
- **Database**: PostgreSQL (Docker / Production) with SQLite automatic fallback for local development.
- **Orchestration**: Docker Compose.

---

## Quick Start & Setup Instructions

### 1. Prerequisites
- Node.js 18+ & npm
- Python 3.10+ & pip
- (Optional) Docker & Docker Compose

### 2. Fast Local Run (Without Docker)

#### Step 1: Install & Start FastAPI Backend
```bash
# Install Python dependencies
pip install -r backend/requirements.txt

# Run database migrations
$env:PYTHONPATH="." ; alembic -c backend/alembic.ini upgrade head

# Seed initial demo data (Optional)
python backend/app/seed.py

# Start FastAPI server on port 8000
$env:PYTHONPATH="." ; uvicorn backend.app.main:app --host 127.0.0.1 --port 8000
```
*FastAPI Interactive Documentation: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)*

#### Step 2: Install & Start Next.js Frontend
```bash
# Install Node dependencies
npm install

# Start Next.js dev server on port 3000
npm run dev -- -p 3000
```
*FundCast Dashboard: [http://localhost:3000](http://localhost:3000)*

---

### 3. Docker Compose Run (PostgreSQL + FastAPI)

```bash
docker-compose up --build
```

---

## Running Unit Tests

Execute the comprehensive `pytest` test suite covering risk scoring, portfolio allocation matrix, glidepath function, vectorized Monte Carlo, probability percentiles, reverse calculator, and market crash stress testing:

```bash
$env:PYTHONPATH="." ; pytest backend/tests/
```

Output:
```text
================ 10 passed in 0.55s =================
```

---

## Verification Matrix

| Requirement | Endpoint / Component | Verification Status |
| :--- | :--- | :--- |
| **Vectorized Monte Carlo** | `POST /api/simulate` | Verified (No Python loops over sims) |
| **Probability Percentiles** | P10, P25, P50, P75, P90 | Verified (Recharts Cone Chart) |
| **Reverse Target Calculator** | `POST /api/reverse-calculate` | Verified (Binary Search Solver) |
| **Stress Test Protocols** | `POST /api/stress-test` | Verified (Crash / Inflation / Recession) |
| **DB Migrations & Seed** | `backend/alembic/` & `seed.py` | Verified (PostgreSQL & SQLite Fallback) |
| **Legal Disclaimer** | §21 Specification Text | Embedded in Footer & Results |

---

## Environment Variables Configuration

Refer to `.env.example`:

```env
DATABASE_URL=sqlite:///./backend/fundcast.db
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

---

## Legal Disclaimer (§21 Specification)

> FundCast is a financial modeling instrument for educational and illustrative purposes only. Projections are probabilistic Monte Carlo simulations based on historical data and user assumptions, not guaranteed future outcomes. Past performance is no indicator of future market returns.
