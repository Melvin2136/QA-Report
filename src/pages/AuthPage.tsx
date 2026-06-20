import { useState, useEffect } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { supabase } from '@/lib/supabase'

export default function AuthPage() {
  const navigate = useNavigate()
  const [tab, setTab] = useState<'signin'|'signup'>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [msg, setMsg] = useState('')

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => { if (data.session) navigate({ to: '/dashboard' }) })
  }, [])

  const signIn = async (e: React.FormEvent) => {
    e.preventDefault(); setError(''); setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (error) setError(error.message)
    else navigate({ to: '/dashboard' })
  }

  const signUp = async (e: React.FormEvent) => {
    e.preventDefault(); setError(''); setLoading(true)
    if (password.length < 8) { setLoading(false); setError('Password must be at least 8 characters'); return }
    const { error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: fullName } } })
    setLoading(false)
    if (error) setError(error.message)
    else setMsg('Account created! Check your email to confirm, then sign in.')
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex' }}>
      <div style={{ flex: 1, background: 'linear-gradient(135deg,#1e3a5f,#0f6e7a)', display: 'none', alignItems: 'center', justifyContent: 'center', padding: 48, color: '#fff' }} className="hidden md:flex">
        <div style={{ maxWidth: 400 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
            </div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 700 }}>QA Command Center</div>
              <div style={{ fontSize: 13, opacity: 0.7 }}>Organization Dashboard · v2.0</div>
            </div>
          </div>
          <h1 style={{ fontSize: 36, fontWeight: 800, lineHeight: 1.2, marginBottom: 16 }}>Sprint-ready QA reports, the professional way.</h1>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {['Organization-level analytics dashboard','7-step guided report wizard','PDF & DOCX exports','Sprint-over-sprint trend analysis'].map(f => (
              <li key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, opacity: 0.9 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>{f}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, background: 'linear-gradient(135deg,#1e3a5f,#0f6e7a)', minHeight: '100vh' }}>
        <div style={{ width: '100%', maxWidth: 420, background: '#fff', borderRadius: 20, padding: 40, boxShadow: '0 20px 60px rgba(0,0,0,0.25)' }}>
          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <div style={{ width: 52, height: 52, borderRadius: 14, background: 'linear-gradient(135deg,#1e3a5f,#0f6e7a)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
            </div>
            <h2 style={{ fontSize: 24, fontWeight: 800, margin: 0, color: '#0f172a' }}>QA Command Center</h2>
            <p style={{ color: '#64748b', fontSize: 13, margin: '6px 0 0' }}>Sign in to your organization</p>
          </div>

          <div style={{ display: 'flex', marginBottom: 24, background: '#f1f5f9', borderRadius: 10, padding: 4 }}>
            {(['signin','signup'] as const).map(t => (
              <button key={t} onClick={() => { setTab(t); setError(''); setMsg('') }} style={{ flex: 1, padding: '9px 0', border: 'none', borderRadius: 7, cursor: 'pointer', fontWeight: 600, fontSize: 13, transition: 'all .15s', background: tab === t ? '#fff' : 'transparent', color: tab === t ? '#1e3a5f' : '#64748b', boxShadow: tab === t ? '0 1px 4px rgba(0,0,0,0.1)' : 'none' }}>
                {t === 'signin' ? 'Sign In' : 'Sign Up'}
              </button>
            ))}
          </div>

          {error && <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '10px 14px', borderRadius: 8, fontSize: 13, marginBottom: 16 }}>{error}</div>}
          {msg && <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', color: '#16a34a', padding: '10px 14px', borderRadius: 8, fontSize: 13, marginBottom: 16 }}>{msg}</div>}

          {tab === 'signin' ? (
            <form onSubmit={signIn} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <Field label="Work email"><input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@company.com" style={iS} /></Field>
              <Field label="Password"><input type="password" required value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" style={iS} /></Field>
              <button type="submit" disabled={loading} style={bS}>{loading ? 'Signing in…' : 'Sign In'}</button>
            </form>
          ) : (
            <form onSubmit={signUp} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <Field label="Full name"><input required value={fullName} onChange={e => setFullName(e.target.value)} placeholder="Jane Doe" style={iS} /></Field>
              <Field label="Work email"><input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@company.com" style={iS} /></Field>
              <Field label="Password"><input type="password" required minLength={8} value={password} onChange={e => setPassword(e.target.value)} placeholder="At least 8 characters" style={iS} /></Field>
              <button type="submit" disabled={loading} style={bS}>{loading ? 'Creating account…' : 'Create Account'}</button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>{label}</label>
      {children}
    </div>
  )
}

const iS: React.CSSProperties = { width: '100%', padding: '11px 14px', border: '1px solid #e2e8f0', borderRadius: 9, fontSize: 14, outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit' }
const bS: React.CSSProperties = { background: 'linear-gradient(135deg,#1e3a5f,#0f6e7a)', color: '#fff', border: 'none', borderRadius: 10, padding: '13px 0', fontWeight: 700, fontSize: 15, cursor: 'pointer', width: '100%', marginTop: 4 }
