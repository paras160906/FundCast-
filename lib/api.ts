import axios from 'axios'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export interface GoalPayload {
  name: string
  target_amount: number
  target_date: string
  current_savings: number
  monthly_contribution: number
  risk_category?: string
}

export interface RiskQuestionnairePayload {
  q1_answer: string
  q2_answer: string
  q3_answer: string
}

export interface SimulationPayload {
  initial_savings: number
  monthly_contribution: number
  target_amount: number
  time_horizon_years: number
  risk_category: string
  num_simulations?: number
  use_glidepath?: boolean
}

export interface StressTestPayload {
  initial_savings: number
  monthly_contribution: number
  target_amount: number
  time_horizon_years: number
  risk_category: string
  protocol: string
  num_simulations?: number
}

export interface ReverseCalcPayload {
  initial_savings: number
  target_amount: number
  time_horizon_years: number
  target_probability: number
  risk_category: string
  num_simulations?: number
}

export const api = {
  createGoal: async (data: GoalPayload) => {
    console.log('[FundCast API Payload - POST /api/goals]:', data)
    const res = await apiClient.post('/goals', data)
    return res.data
  },
  getGoal: async (id: string) => {
    const res = await apiClient.get(`/goals/${id}`)
    return res.data
  },
  submitRiskProfile: async (data: RiskQuestionnairePayload) => {
    console.log('[FundCast API Payload - POST /api/risk-profile]:', data)
    const res = await apiClient.post('/risk-profile', data)
    return res.data
  },
  runSimulation: async (data: SimulationPayload) => {
    console.log('[FundCast API Payload - POST /api/simulate]:', data)
    const res = await apiClient.post('/simulate', data)
    return res.data
  },
  runStressTest: async (data: StressTestPayload) => {
    console.log('[FundCast API Payload - POST /api/stress-test]:', data)
    const res = await apiClient.post('/stress-test', data)
    return res.data
  },
  reverseCalculate: async (data: ReverseCalcPayload) => {
    console.log('[FundCast API Payload - POST /api/reverse-calculate]:', data)
    const res = await apiClient.post('/reverse-calculate', data)
    return res.data
  },
}
