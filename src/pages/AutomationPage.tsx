import { Link } from '@tanstack/react-router'
import { useSprintData } from '@/lib/store'
import { Bot, CheckCircle2, XCircle, MinusCircle, ArrowLeft, ArrowRight } from 'lucide-react'

export default function AutomationPage() {
  const { data, update } = useSprintData()
  const a = data.automation
  const patch = (p: Partial<typeof a>) => update({ automation: { ...a, ...p } })
  const num = (s: string) => Math.max(0, parseInt(s) || 0)
  const autoPct = a.totalCases > 0 ? (a.automatedCases / a.totalCases * 100).toFixed(1) : '0.0'
  const total = a.passed + a.failed + a.skipped
  const passPct = total > 0 ? (a.passed / total * 100).toFixed(1) : '0.0'

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 24 }}>
      <h1 style={h1}>Automation</h1>
      <p style={sub}>Track automation coverage and run results for this sprint.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, marginBottom: 20 }}>
        <Stat icon={<Bot size={20} color="#1e3a5f" />} label="Automation Coverage" value={`${autoPct}%`} sub={`${a.automatedCases}/${a.totalCases} cases`} />
        <Stat icon={<CheckCircle2 size={20} color="#16a34a" />} label="Pass Rate" value={`${passPct}%`} sub={`${a.passed}/${total} run`} />
        <Stat icon={<XCircle size={20} color="#dc2626" />} label="Failures" value={String(a.failed)} sub={`${a.skipped} skipped`} />
      </div>

      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 24, marginBottom: 20 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <div><L>Framework</L><input value={a.framework} onChange={e => patch({ framework: e.target.value })} placeholder="Playwright, Cypress…" style={inp} /></div>
          <div><L>Total Test Cases</L><input type="number" min={0} value={a.totalCases} onChange={e => patch({ totalCases: num(e.target.value) })} style={inp} /></div>
          <div><L>Automated Cases</L><input type="number" min={0} value={a.automatedCases} onChange={e => patch({ automatedCases: num(e.target.value) })} style={inp} /></div>
          <div><L>Passed ✓</L><input type="number" min={0} value={a.passed} onChange={e => patch({ passed: num(e.target.value) })} style={inp} /></div>
          <div><L>Failed ✗</L><input type="number" min={0} value={a.failed} onChange={e => patch({ failed: num(e.target.value) })} style={inp} /></div>
          <div><L>Skipped —</L><input type="number" min={0} value={a.skipped} onChange={e => patch({ skipped: num(e.target.value) })} style={inp} /></div>
          <div style={{ gridColumn: '1/-1' }}><L>Notes</L><textarea rows={3} value={a.notes} onChange={e => patch({ notes: e.target.value })} placeholder="Flaky tests, infra issues, follow-ups…" style={{ ...inp, resize: 'vertical' }} /></div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <Link to="/risks" style={outBtn}><ArrowLeft size={15} /> Risks</Link>
        <Link to="/kpis" style={nextBtn}>Manual KPIs <ArrowRight size={15} /></Link>
      </div>
    </div>
  )
}

function Stat({ icon, label, value, sub }: { icon: React.ReactNode; label: string; value: string; sub: string }) {
  return (
    <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '16px 20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#64748b', marginBottom: 8 }}>{icon}{label}</div>
      <div style={{ fontSize: 30, fontWeight: 900, color: '#1e3a5f', letterSpacing: '-0.02em' }}>{value}</div>
      <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 3 }}>{sub}</div>
    </div>
  )
}

function L({ children }: { children: React.ReactNode }) { return <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#64748b', marginBottom: 5 }}>{children}</div> }
const h1: React.CSSProperties = { fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em', color: '#0f172a', margin: '0 0 4px' }
const sub: React.CSSProperties = { color: '#64748b', fontSize: 14, marginBottom: 24 }
const inp: React.CSSProperties = { width: '100%', padding: '9px 12px', border: '1px solid #e2e8f0', borderRadius: 8, fontSize: 13, outline: 'none', background: '#fff' }
const nextBtn: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: 6, background: 'linear-gradient(135deg,#1e3a5f,#0f6e7a)', color: '#fff', padding: '11px 22px', borderRadius: 10, textDecoration: 'none', fontWeight: 700, fontSize: 14 }
const outBtn: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: 6, background: '#fff', color: '#1e3a5f', padding: '11px 22px', borderRadius: 10, textDecoration: 'none', fontWeight: 700, fontSize: 14, border: '1px solid #e2e8f0' }
