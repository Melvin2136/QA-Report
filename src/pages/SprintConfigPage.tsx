import { Link } from '@tanstack/react-router'
import { useSprintData, availableDays, type Engineer } from '@/lib/store'
import { uid } from '@/lib/utils'
import { Plus, Trash2, ArrowRight } from 'lucide-react'

export default function SprintConfigPage() {
  const { data, update } = useSprintData()
  const setEng = (id: string, patch: Partial<Engineer>) => update({ engineers: data.engineers.map(e => e.id === id ? { ...e, ...patch } : e) })
  const addEng = () => update({ engineers: [...data.engineers, { id: uid(), name: '', product: 'LM', sprintDays: 10, leaveDays: 0, qaAllocPct: 100 }] })
  const removeEng = (id: string) => update({ engineers: data.engineers.filter(e => e.id !== id) })

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 24 }}>
      <h1 style={h1}>Sprint Configuration</h1>
      <p style={sub}>Set up sprint details and team information</p>

      <Card title="Sprint Details">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
          {[
            { label: 'Sprint Name', key: 'sprintName', val: data.sprintName, type: 'text' },
            { label: 'Start Date', key: 'startDate', val: data.startDate, type: 'date' },
            { label: 'End Date', key: 'endDate', val: data.endDate, type: 'date' },
            { label: 'QA Lead', key: 'qaLead', val: data.qaLead, type: 'text', placeholder: 'e.g. Sheihulakbar S' },
            { label: 'Linnk Me Product', key: 'linkMeProduct', val: data.linkMeProduct, type: 'text' },
            { label: 'Linnk Us Product', key: 'linkUsProduct', val: data.linkUsProduct, type: 'text' },
          ].map(f => (
            <div key={f.key}>
              <label style={lbl}>{f.label}</label>
              <input type={f.type} value={f.val} placeholder={(f as any).placeholder} onChange={e => update({ [f.key]: e.target.value } as any)} style={inp} />
            </div>
          ))}
        </div>
      </Card>

      <Card title="Team Capacity" action={<button onClick={addEng} style={addBtn}><Plus size={14} /> Add Engineer</button>}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {data.engineers.map(e => (
            <div key={e.id} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr 1fr auto', gap: 10, alignItems: 'end', background: '#f8fafc', borderRadius: 10, padding: '12px 14px', border: '1px solid #e2e8f0' }}>
              <div><label style={lbl}>Name</label><input value={e.name} placeholder="Engineer name" onChange={ev => setEng(e.id, { name: ev.target.value })} style={inp} /></div>
              <div><label style={lbl}>Product</label>
                <select value={e.product} onChange={ev => setEng(e.id, { product: ev.target.value as 'LM'|'LU' })} style={inp}>
                  <option value="LM">LM</option><option value="LU">LU</option>
                </select>
              </div>
              <div><label style={lbl}>Sprint Days</label><input type="number" min={0} value={e.sprintDays} onChange={ev => setEng(e.id, { sprintDays: +ev.target.value })} style={inp} /></div>
              <div><label style={lbl}>Leave Days</label><input type="number" min={0} value={e.leaveDays} onChange={ev => setEng(e.id, { leaveDays: +ev.target.value })} style={inp} /></div>
              <div><label style={lbl}>Alloc %</label><input type="number" min={0} max={100} value={e.qaAllocPct} onChange={ev => setEng(e.id, { qaAllocPct: +ev.target.value })} style={inp} /></div>
              <div><label style={lbl}>Available</label><input readOnly value={availableDays(e).toFixed(1)} style={{ ...inp, background: '#e2e8f0', fontWeight: 700 }} /></div>
              <button onClick={() => removeEng(e.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444', padding: 6 }}><Trash2 size={16} /></button>
            </div>
          ))}
        </div>
      </Card>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 24 }}>
        <Link to="/upload" style={nextBtn}>Next: Upload Files <ArrowRight size={16} /></Link>
      </div>
    </div>
  )
}

function Card({ title, children, action }: { title: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 24, marginBottom: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
        <h2 style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#1e3a5f', margin: 0 }}>{title}</h2>
        {action}
      </div>
      {children}
    </div>
  )
}

const h1: React.CSSProperties = { fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em', color: '#0f172a', margin: '0 0 4px' }
const sub: React.CSSProperties = { color: '#64748b', fontSize: 14, marginBottom: 24 }
const lbl: React.CSSProperties = { display: 'block', fontSize: 11, fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 5 }
const inp: React.CSSProperties = { width: '100%', padding: '8px 12px', border: '1px solid #e2e8f0', borderRadius: 8, fontSize: 13, outline: 'none', background: '#fff' }
const addBtn: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: 6, background: '#1e3a5f', color: '#fff', border: 'none', borderRadius: 8, padding: '7px 14px', cursor: 'pointer', fontSize: 13, fontWeight: 600 }
const nextBtn: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: 6, background: 'linear-gradient(135deg,#1e3a5f,#0f6e7a)', color: '#fff', padding: '12px 24px', borderRadius: 10, textDecoration: 'none', fontWeight: 700, fontSize: 14 }
