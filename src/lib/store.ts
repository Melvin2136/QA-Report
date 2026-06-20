import { useEffect, useState } from 'react'

export type Engineer = { id: string; name: string; product: 'LM'|'LU'; sprintDays: number; leaveDays: number; qaAllocPct: number }
export type UploadedFile = { id: string; name: string; size: number; category: 'Jira Export'|'Test Runs'|'Coverage'|'Other'; addedAt: string }
export type Escalation = { id: string; title: string; severity: 'Low'|'Medium'|'High'|'Critical'; owner: string; status: 'Open'|'In Progress'|'Resolved'; dateRaised: string; notes: string }
export type Risk = { id: string; description: string; impact: 'Low'|'Medium'|'High'; likelihood: 'Low'|'Medium'|'High'; mitigation: string; owner: string }
export type AutomationStats = { framework: string; totalCases: number; automatedCases: number; passed: number; failed: number; skipped: number; notes: string }
export type KPIs = { bugsFound: number; bugsFixed: number; criticalBugs: number; testCasesExecuted: number; passRate: number; defectLeakage: number; requirementsCovered: number; notes: string }
export type SprintData = { sprintName: string; startDate: string; endDate: string; qaLead: string; linkMeProduct: string; linkUsProduct: string; engineers: Engineer[]; files: UploadedFile[]; escalations: Escalation[]; risks: Risk[]; automation: AutomationStats; kpis: KPIs }

const KEY = 'qa-report-sprint'
const defaults: SprintData = {
  sprintName: 'Sprint 4', startDate: '', endDate: '', qaLead: '', linkMeProduct: 'Linnk Me ATS', linkUsProduct: 'Linnk Us AI Platform',
  engineers: [
    { id: '1', name: '', product: 'LM', sprintDays: 10, leaveDays: 0, qaAllocPct: 100 },
    { id: '2', name: '', product: 'LU', sprintDays: 10, leaveDays: 0, qaAllocPct: 100 },
  ],
  files: [], escalations: [], risks: [],
  automation: { framework: 'Playwright', totalCases: 0, automatedCases: 0, passed: 0, failed: 0, skipped: 0, notes: '' },
  kpis: { bugsFound: 0, bugsFixed: 0, criticalBugs: 0, testCasesExecuted: 0, passRate: 0, defectLeakage: 0, requirementsCovered: 0, notes: '' },
}

function load(): SprintData {
  try { const raw = localStorage.getItem(KEY); if (raw) { const p = JSON.parse(raw); return { ...defaults, ...p, automation: { ...defaults.automation, ...(p.automation ?? {}) }, kpis: { ...defaults.kpis, ...(p.kpis ?? {}) } } } } catch {}
  return defaults
}

export function useSprintData() {
  const [data, setData] = useState<SprintData>(defaults)
  useEffect(() => setData(load()), [])
  const update = (patch: Partial<SprintData>) => {
    setData(d => { const next = { ...d, ...patch }; try { localStorage.setItem(KEY, JSON.stringify(next)) } catch {}; return next })
  }
  return { data, update }
}

export function availableDays(e: Engineer) { return Math.max(0, (e.sprintDays - e.leaveDays) * (e.qaAllocPct / 100)) }

export { uid } from '@/lib/utils'
