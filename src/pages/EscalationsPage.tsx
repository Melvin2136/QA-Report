import { Link } from '@tanstack/react-router'
import { useSprintData, uid, type Escalation } from '@/lib/store'
import { Plus, Trash2, AlertTriangle, ArrowLeft, ArrowRight } from 'lucide-react'

const SEV: Escalation['severity'][] = ['Low','Medium','High','Critical']
const STA: Escalation['status'][] = ['Open','In Progress','Resolved']
const sc: Record<Escalation['severity'], string> = { Low: '#f0fdf4', Medium: '#fefce8', High: '#fff7ed', Critical: '#fef2f2' }
const st: Record<Escalation['severity'], string> = { Low: '#16a34a', Medium: '#ca8a04', High: '#ea580c', Critical: '#dc2626' }

export default function EscalationsPage() {
  const { data, update } = useSprintData()
  const add = () => update({ escalations: [...data.escalations, { id: uid(), title: '', severity: 'Medium', owner: '', status: 'Open', dateRaised: new Date().toISOString().slice(0,10), notes: '' }] })
  const patch = (id: string, p: Partial<Escalation>) => update({ escalations: data.escalations.map(e => e.id === id ? { ...e, ...p } : e) })
  const remove = (id: string) => update({ escalations: data.escalations.filter(e => e.id !== id) })

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
        <div><h1 style={h1}>Escalations</h1><p style={sub}>Capture blockers, customer issues and leadership-attention items.</p></div>
        <button onClick={add} style={addBtn}><Plus size={15} /> Add Escalation</button>
      </div>

      {data.escalations.length === 0 && (
        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 48, textAlign: 'center' }}>
          <AlertTriangle size={36} color="#1e3a5f" style={{ margin: '0 auto 12px' }} />
          <p style={{ fontWeight: 700, margin: '0 0 4px' }}>No escalations recorded</p>
          <p style={{ color: '#94a3b8', fontSize: 13 }}>Click "Add Escalation" to log one.</p>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {data.escalations.map((e, i) => (
          <div key={e.id} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ width: 28, height: 28, borderRadius: '50%', background: '#1e3a5f', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700 }}>{i + 1}</span>
                <span style={{ fontSize: 11, fontWeight: 700, padding: '2px 10px', borderRadius: 99, background: sc[e.severity], color: st[e.severity] }}>{e.severity}</span>
              </div>
              <button onClick={() => remove(e.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444' }}><Trash2 size={16} /></button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div style={{ gridColumn: '1/-1' }}><L>Title</L><input value={e.title} onChange={ev => patch(e.id, { title: ev.target.value })} placeholder="Short summary" style={inp} /></div>
              <div><L>Severity</L><select value={e.severity} onChange={ev => patch(e.id, { severity: ev.target.value as Escalation['severity'] })} style={inp}>{SEV.map(s => <option key={s}>{s}</option>)}</select></div>
              <div><L>Status</L><select value={e.status} onChange={ev => patch(e.id, { status: ev.target.value as Escalation['status'] })} style={inp}>{STA.map(s => <option key={s}>{s}</option>)}</select></div>
              <div><L>Owner</L><input value={e.owner} onChange={ev => patch(e.id, { owner: ev.target.value })} placeholder="Person responsible" style={inp} /></div>
              <div><L>Date Raised</L><input type="date" value={e.dateRaised} onChange={ev => patch(e.id, { dateRaised: ev.target.value })} style={inp} /></div>
              <div style={{ gridColumn: '1/-1' }}><L>Notes</L><textarea rows={2} value={e.notes} onChange={ev => patch(e.id, { notes: ev.target.value })} placeholder="Context, links, next steps…" style={{ ...inp, resize: 'vertical' }} /></div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 24 }}>
        <Link to="/upload" style={outBtn}><ArrowLeft size={15} /> Upload Files</Link>
        <Link to="/risks" style={nextBtn}>Risks <ArrowRight size={15} /></Link>
      </div>
    </div>
  )
}

function L({ children }: { children: React.ReactNode }) { return <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#64748b', marginBottom: 5 }}>{children}</div> }
const h1: React.CSSProperties = { fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em', color: '#0f172a', margin: 0 }
const sub: React.CSSProperties = { color: '#64748b', fontSize: 14, margin: '4px 0 0' }
const addBtn: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: 6, background: '#1e3a5f', color: '#fff', border: 'none', borderRadius: 8, padding: '9px 16px', cursor: 'pointer', fontSize: 13, fontWeight: 600 }
const inp: React.CSSProperties = { width: '100%', padding: '9px 12px', border: '1px solid #e2e8f0', borderRadius: 8, fontSize: 13, outline: 'none', background: '#fff' }
const nextBtn: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: 6, background: 'linear-gradient(135deg,#1e3a5f,#0f6e7a)', color: '#fff', padding: '11px 22px', borderRadius: 10, textDecoration: 'none', fontWeight: 700, fontSize: 14 }
const outBtn: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: 6, background: '#fff', color: '#1e3a5f', padding: '11px 22px', borderRadius: 10, textDecoration: 'none', fontWeight: 700, fontSize: 14, border: '1px solid #e2e8f0' }
