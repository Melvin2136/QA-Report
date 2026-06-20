import { Link } from '@tanstack/react-router'
import { useSprintData, uid, type Risk } from '@/lib/store'
import { Plus, Trash2, ShieldAlert, ArrowLeft, ArrowRight } from 'lucide-react'

const LVL: Risk['impact'][] = ['Low','Medium','High']
const score = (r: Risk) => { const m={Low:1,Medium:2,High:3}; const s=m[r.impact]*m[r.likelihood]; return s>=6?{l:'High',c:'#fef2f2',t:'#dc2626'}:s>=3?{l:'Medium',c:'#fefce8',t:'#ca8a04'}:{l:'Low',c:'#f0fdf4',t:'#16a34a'} }

export default function RisksPage() {
  const { data, update } = useSprintData()
  const add = () => update({ risks: [...data.risks, { id: uid(), description: '', impact: 'Medium', likelihood: 'Medium', mitigation: '', owner: '' }] })
  const patch = (id: string, p: Partial<Risk>) => update({ risks: data.risks.map(r => r.id === id ? { ...r, ...p } : r) })
  const remove = (id: string) => update({ risks: data.risks.filter(r => r.id !== id) })

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
        <div><h1 style={h1}>Risks</h1><p style={sub}>Identify quality risks, score them and assign mitigation owners.</p></div>
        <button onClick={add} style={addBtn}><Plus size={15} /> Add Risk</button>
      </div>

      {data.risks.length === 0 && (
        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 48, textAlign: 'center' }}>
          <ShieldAlert size={36} color="#1e3a5f" style={{ margin: '0 auto 12px' }} />
          <p style={{ fontWeight: 700, margin: '0 0 4px' }}>No risks captured</p>
          <p style={{ color: '#94a3b8', fontSize: 13 }}>Add the risks impacting this sprint's quality.</p>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {data.risks.map((r, i) => {
          const sc = score(r)
          return (
            <div key={r.id} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 28, height: 28, borderRadius: '50%', background: '#1e3a5f', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700 }}>{i + 1}</span>
                  <span style={{ fontSize: 11, fontWeight: 700, padding: '2px 10px', borderRadius: 99, background: sc.c, color: sc.t }}>Risk: {sc.l}</span>
                </div>
                <button onClick={() => remove(r.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444' }}><Trash2 size={16} /></button>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div style={{ gridColumn: '1/-1' }}><L>Description</L><textarea rows={2} value={r.description} onChange={e => patch(r.id, { description: e.target.value })} placeholder="What could go wrong?" style={{ ...inp, resize: 'vertical' }} /></div>
                <div><L>Impact</L><select value={r.impact} onChange={e => patch(r.id, { impact: e.target.value as Risk['impact'] })} style={inp}>{LVL.map(l => <option key={l}>{l}</option>)}</select></div>
                <div><L>Likelihood</L><select value={r.likelihood} onChange={e => patch(r.id, { likelihood: e.target.value as Risk['likelihood'] })} style={inp}>{LVL.map(l => <option key={l}>{l}</option>)}</select></div>
                <div><L>Owner</L><input value={r.owner} onChange={e => patch(r.id, { owner: e.target.value })} placeholder="Owner" style={inp} /></div>
                <div style={{ gridColumn: '1/-1' }}><L>Mitigation</L><textarea rows={2} value={r.mitigation} onChange={e => patch(r.id, { mitigation: e.target.value })} placeholder="How will we reduce this risk?" style={{ ...inp, resize: 'vertical' }} /></div>
              </div>
            </div>
          )
        })}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 24 }}>
        <Link to="/escalations" style={outBtn}><ArrowLeft size={15} /> Escalations</Link>
        <Link to="/automation" style={nextBtn}>Automation <ArrowRight size={15} /></Link>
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
