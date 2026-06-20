import { Link } from '@tanstack/react-router'
import { useSprintData } from '@/lib/store'
import { BugPlay, CheckCheck, AlertOctagon, ArrowLeft, ArrowRight } from 'lucide-react'

export default function KpisPage() {
  const { data, update } = useSprintData()
  const k = data.kpis
  const patch = (p: Partial<typeof k>) => update({ kpis: { ...k, ...p } })
  const num = (s: string, max?: number) => { let v = Math.max(0, parseFloat(s) || 0); if (max !== undefined) v = Math.min(max, v); return v }
  const fixRate = k.bugsFound > 0 ? (k.bugsFixed / k.bugsFound * 100).toFixed(1) : '0.0'

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 24 }}>
      <h1 style={h1}>Manual KPIs</h1>
      <p style={sub}>Capture key quality indicators from manual testing.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, marginBottom: 20 }}>
        <Stat icon={<BugPlay size={20} color="#1e3a5f" />} label="Bugs Found" value={String(k.bugsFound)} sub={`${k.criticalBugs} critical`} />
        <Stat icon={<CheckCheck size={20} color="#16a34a" />} label="Fix Rate" value={`${fixRate}%`} sub={`${k.bugsFixed} fixed`} />
        <Stat icon={<AlertOctagon size={20} color="#ea580c" />} label="Defect Leakage" value={String(k.defectLeakage)} sub="post-release" />
      </div>

      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 24, marginBottom: 20 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <NF label="Bugs Found" value={k.bugsFound} onChange={v => patch({ bugsFound: v })} />
          <NF label="Bugs Fixed" value={k.bugsFixed} onChange={v => patch({ bugsFixed: v })} />
          <NF label="Critical Bugs" value={k.criticalBugs} onChange={v => patch({ criticalBugs: v })} />
          <NF label="Test Cases Executed" value={k.testCasesExecuted} onChange={v => patch({ testCasesExecuted: v })} />
          <NF label="Pass Rate (%)" value={k.passRate} onChange={v => patch({ passRate: v })} max={100} />
          <NF label="Requirements Covered (%)" value={k.requirementsCovered} onChange={v => patch({ requirementsCovered: v })} max={100} />
          <NF label="Defect Leakage (post-release)" value={k.defectLeakage} onChange={v => patch({ defectLeakage: v })} />
          <div style={{ gridColumn: '1/-1' }}><L>Notes</L><textarea rows={3} value={k.notes} onChange={e => patch({ notes: e.target.value })} placeholder="Observations, findings, callouts…" style={{ ...inp, resize: 'vertical' }} /></div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <Link to="/automation" style={outBtn}><ArrowLeft size={15} /> Automation</Link>
        <Link to="/report" style={nextBtn}>Generate Report <ArrowRight size={15} /></Link>
      </div>
    </div>
  )
}

function NF({ label, value, onChange, max }: { label: string; value: number; onChange: (v: number) => void; max?: number }) {
  return <div><L>{label}</L><input type="number" min={0} max={max} value={value} onChange={e => { let v = Math.max(0, parseFloat(e.target.value) || 0); if (max !== undefined) v = Math.min(max, v); onChange(v) }} style={inp} /></div>
}
function Stat({ icon, label, value, sub }: { icon: React.ReactNode; label: string; value: string; sub: string }) {
  return <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '16px 20px' }}><div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#64748b', marginBottom: 8 }}>{icon}{label}</div><div style={{ fontSize: 30, fontWeight: 900, color: '#1e3a5f', letterSpacing: '-0.02em' }}>{value}</div><div style={{ fontSize: 11, color: '#94a3b8', marginTop: 3 }}>{sub}</div></div>
}
function L({ children }: { children: React.ReactNode }) { return <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#64748b', marginBottom: 5 }}>{children}</div> }
const h1: React.CSSProperties = { fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em', color: '#0f172a', margin: '0 0 4px' }
const sub: React.CSSProperties = { color: '#64748b', fontSize: 14, marginBottom: 24 }
const inp: React.CSSProperties = { width: '100%', padding: '9px 12px', border: '1px solid #e2e8f0', borderRadius: 8, fontSize: 13, outline: 'none', background: '#fff' }
const nextBtn: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: 6, background: 'linear-gradient(135deg,#1e3a5f,#0f6e7a)', color: '#fff', padding: '11px 22px', borderRadius: 10, textDecoration: 'none', fontWeight: 700, fontSize: 14 }
const outBtn: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: 6, background: '#fff', color: '#1e3a5f', padding: '11px 22px', borderRadius: 10, textDecoration: 'none', fontWeight: 700, fontSize: 14, border: '1px solid #e2e8f0' }
