export interface ScanRecord {
  id: string
  target: string
  timestamp: number
  results: any
  tags: string[]
}

export interface CustomRule {
  id: string
  name: string
  pattern: string
  active: boolean
}

export interface ScanSchedule {
  id: string
  target: string
  frequency: "daily" | "weekly" | "monthly"
  nextRun: number
}

// In-memory storage (in production, use a real database)
const scanHistory: ScanRecord[] = []
let customRules: CustomRule[] = []
const schedules: ScanSchedule[] = []

export const db = {
  addScan: (record: ScanRecord) => {
    scanHistory.push(record)
    return record
  },
  getScanHistory: () => scanHistory,
  getScan: (id: string) => scanHistory.find((s) => s.id === id),
  addRule: (rule: CustomRule) => {
    customRules.push(rule)
    return rule
  },
  getRules: () => customRules,
  deleteRule: (id: string) => {
    customRules = customRules.filter((r) => r.id !== id)
  },
  addSchedule: (schedule: ScanSchedule) => {
    schedules.push(schedule)
    return schedule
  },
  getSchedules: () => schedules,
}
