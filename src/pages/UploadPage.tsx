import { useRef } from 'react'
import { Link } from '@tanstack/react-router'
import { useSprintData, uid, type UploadedFile } from '@/lib/store'
import { Upload, Trash2, FileIcon, ArrowLeft, ArrowRight } from 'lucide-react'

const CATS: UploadedFile['category'][] = ['Jira Export','Test Runs','Coverage','Other']
const fmt = (b: number) => b < 1024 ? `${b} B` : b < 1048576 ? `${(b/1024).toFixed(1)} KB` : `${(b/1048576).toFixed(2)} MB`

export default function UploadPage() {
  const { data, update } = useSprintData()
  const inputRef = useRef<HTMLInputElement>(null)

  const onPick = (cat: UploadedFile['category']) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? [])
    if (!files.length) return
    update({ files: [...data.files, ...files.map(f => ({ id: uid(), name: f.name, size: f.size, category: cat, addedAt: new Date().toISOString() }))] })
    e.target.value = ''
  }
  const remove = (id: string) => update({ files: data.files.filter(f => f.id !== id) })
  const setCat = (id: string, cat: UploadedFile['category']) => update({ files: data.files.map(f => f.id === id ? { ...f, category: cat } : f) })

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 24 }}>
      <h1 style={h1}>Upload Files</h1>
      <p style={sub}>Attach Jira exports, test run outputs, and coverage reports for this sprint.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14, marginBottom: 20 }}>
        {CATS.map(cat => (
          <label key={cat} style={{ background: '#fff', border: '2px dashed #e2e8f0', borderRadius: 12, padding: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, cursor: 'pointer', transition: 'all .15s' }}>
            <input type="file" multiple style={{ display: 'none' }} onChange={onPick(cat)} />
            <Upload size={24} color="#1e3a5f" />
            <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#64748b' }}>{cat}</div>
            <div style={{ fontSize: 11, color: '#94a3b8' }}>Click to choose files</div>
          </label>
        ))}
      </div>

      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, overflow: 'hidden', marginBottom: 20 }}>
        <div style={{ padding: '14px 20px', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ margin: 0, fontSize: 14, fontWeight: 700 }}>Attached Files</h2>
          <span style={{ fontSize: 12, color: '#94a3b8' }}>{data.files.length} file(s)</span>
        </div>
        {data.files.length === 0 ? (
          <div style={{ padding: 48, textAlign: 'center', color: '#94a3b8', fontSize: 14 }}>No files attached yet.</div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead style={{ background: '#f8fafc' }}>
              <tr>{['File','Category','Size',''].map(h => <th key={h} style={{ textAlign: 'left', padding: '10px 16px', fontWeight: 600, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#64748b' }}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {data.files.map(f => (
                <tr key={f.id} style={{ borderTop: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 8 }}><FileIcon size={15} color="#1e3a5f" /><span style={{ fontWeight: 600 }}>{f.name}</span></td>
                  <td style={{ padding: '12px 16px' }}>
                    <select value={f.category} onChange={e => setCat(f.id, e.target.value as UploadedFile['category'])} style={{ border: '1px solid #e2e8f0', borderRadius: 6, padding: '4px 8px', fontSize: 12 }}>
                      {CATS.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </td>
                  <td style={{ padding: '12px 16px', color: '#94a3b8' }}>{fmt(f.size)}</td>
                  <td style={{ padding: '12px 16px', textAlign: 'right' }}>
                    <button onClick={() => remove(f.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444' }}><Trash2 size={15} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <Link to="/sprint-config" style={outBtn}><ArrowLeft size={15} /> Sprint Config</Link>
        <Link to="/escalations" style={nextBtn}>Escalations <ArrowRight size={15} /></Link>
      </div>
    </div>
  )
}

const h1: React.CSSProperties = { fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em', color: '#0f172a', margin: '0 0 4px' }
const sub: React.CSSProperties = { color: '#64748b', fontSize: 14, marginBottom: 24 }
const nextBtn: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: 6, background: 'linear-gradient(135deg,#1e3a5f,#0f6e7a)', color: '#fff', padding: '11px 22px', borderRadius: 10, textDecoration: 'none', fontWeight: 700, fontSize: 14 }
const outBtn: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: 6, background: '#fff', color: '#1e3a5f', padding: '11px 22px', borderRadius: 10, textDecoration: 'none', fontWeight: 700, fontSize: 14, border: '1px solid #e2e8f0' }
