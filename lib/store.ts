import { create } from 'zustand'

export interface Percentiles {
  p10: number
  p25: number
  p50: number
  p75: number
  p90: number
}

export interface SimulationResultData {
  simulation_id?: string
  probability_of_success: number
  percentiles: Percentiles
  expected_wealth: number
  asset_allocation: Record<string, number>
  simulation_count: number
}

interface FundCastState {
  // Goal parameters
  selectedGoal: string
  targetAmount: number
  targetDate: string
  currentSavings: number
  monthlyContribution: number
  timeHorizonYears: number
  createdGoalId: string | null

  // Risk profile
  q1Answer: string
  q2Answer: string
  q3Answer: string
  riskScore: number
  riskCategory: string

  // Simulation results
  simulationData: SimulationResultData | null

  // Setters
  setGoalData: (data: Partial<{
    selectedGoal: string
    targetAmount: number
    targetDate: string
    currentSavings: number
    monthlyContribution: number
    timeHorizonYears: number
    createdGoalId: string
  }>) => void

  setRiskData: (data: Partial<{
    q1Answer: string
    q2Answer: string
    q3Answer: string
    riskScore: number
    riskCategory: string
  }>) => void

  setSimulationData: (data: SimulationResultData | null) => void
  resetStore: () => void
}

export const useFundCastStore = create<FundCastState>((set) => ({
  // Default values
  selectedGoal: 'Retirement',
  targetAmount: 5000000,
  targetDate: '2032-12-31',
  currentSavings: 1200000,
  monthlyContribution: 30000,
  timeHorizonYears: 8,
  createdGoalId: null,

  q1Answer: 'Do nothing',
  q2Answer: '7-15 years',
  q3Answer: 'An acceptable side-effect of growth',
  riskScore: 60,
  riskCategory: 'Moderate',

  simulationData: null,

  setGoalData: (data) => set((state) => ({ ...state, ...data })),
  setRiskData: (data) => set((state) => ({ ...state, ...data })),
  setSimulationData: (data) => set((state) => ({ simulationData: data })),

  resetStore: () => set({
    selectedGoal: 'Retirement',
    targetAmount: 5000000,
    targetDate: '2032-12-31',
    currentSavings: 1200000,
    monthlyContribution: 30000,
    timeHorizonYears: 8,
    createdGoalId: null,
    riskCategory: 'Moderate',
    simulationData: null,
  }),
}))
