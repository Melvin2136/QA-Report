import { useEffect, useState } from 'react'
import { Link, useNavigate, useRouterState, Outlet } from '@tanstack/react-router'
import { supabase } from '@/lib/supabase'
import { LayoutDashboard, Settings2, Upload, AlertTriangle, ShieldAlert, Cpu, BarChart3, FileText, ClipboardCheck, LogOut, Menu, X } from 'lucide-react'

const NAV = [
  { group: 'Analytics', items: [{ n: 0, label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard }] },
  { group: 'Setup', items: [{ n: 1, label: 'Sprint Config', to: '/sprint-config', icon: Settings2 }, { n: 2, label: 'Upload Files', to: '/upload', icon: Upload }] },
  { group: 'Manual Data', items: [{ n: 3, label: 'Escalations', to: '/escalations', icon: AlertTriangle }, { n: 4, label: 'Risks', to: '/risks', icon: ShieldAlert }, { n: 5, label: 'Automation', to: '/automation', icon: Cpu }, { n: 6, label: 'Manual KPIs', to: '/kpis', icon: BarChart3 }] },
  { group: 'Output', items: [{ n: 7, label: 'Generate Report', to: '/report', icon: FileText }] },
]

export default function Layout() {
  const navigate = useNavigate()
  const pathname = useRouterState({ select: s => s.location.pathname })
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => { if (!data.session) navigate({ to: '/auth' }) })
    const { data: sub } = supabase.auth.onAuthStateChange((_, session) => { if (!session) navigate({ to: '/auth' }) })
    return () => sub.subscription.unsubscribe()
  }, [])

  const logout = async () => { await supabase.auth.signOut(); navigate({ to: '/auth' }) }

  const SidebarContent = () => (
    <div style={{ padding: '16px 12px' }}>
      {NAV.map(g => (
        <div key={g.group} style={{ marginBottom: 8 }}>
          <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#94a3b8', padding: '8px 10px 4px' }}>{g.group}</div>
          {g.items.map(item => {
            const active = pathname === item.to
            const Icon = item.icon
            return (
              <Link key={item.to} to={item.to} onClick={() => setSidebarOpen(false)}
                style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 10px', borderRadius: 8, marginBottom: 2, textDecoration: 'none', background: active ? 'rgba(30,58,95,0.1)' : 'transparent', color: active ? '#1e3a5f' : '#64748b', fontWeight: active ? 700 : 400, fontSize: 13, transition: 'all .15s' }}>
                <span style={{ width: 26, height: 26, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: active ? '#1e3a5f' : '#f1f5f9', color: active ? '#fff' : '#64748b', fontSize: 11, fontWeight: 700, flexShrink: 0 }}>
                  {item.n === 0 ? <Icon size={13} /> : item.n}
                </span>
                {item.label}
              </Link>
            )
          })}
        </div>
      ))}
    </div>
  )

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fafc' }}>
      {/* Desktop sidebar */}
      <aside style={{ width: 200, background: '#fff', borderRight: '1px solid #e2e8f0', flexShrink: 0, position: 'sticky', top: 0, height: '100vh', overflowY: 'auto' }} className="hidden md:block">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex' }}>
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)' }} onClick={() => setSidebarOpen(false)} />
          <div style={{ position: 'relative', width: 220, background: '#fff', height: '100vh', overflowY: 'auto', zIndex: 51 }}>
            <button onClick={() => setSidebarOpen(false)} style={{ position: 'absolute', top: 12, right: 12, background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}>
              <X size={20} />
            </button>
            <SidebarContent />
          </div>
        </div>
      )}

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* Header */}
        <header style={{ height: 60, background: 'linear-gradient(135deg,#1e3a5f,#0f6e7a)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', position: 'sticky', top: 0, zIndex: 40 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button onClick={() => setSidebarOpen(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#fff', display: 'flex', padding: 4 }} className="md:hidden">
              <Menu size={20} />
            </button>
            <Link to="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', color: '#fff' }}>
              <div style={{ width: 36, height: 36, borderRadius: 9, background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ClipboardCheck size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 16, lineHeight: 1.2 }}>QA Command Center</div>
                <div style={{ fontSize: 11, opacity: 0.75 }}>Linnk Me · Linnk Us</div>
              </div>
            </Link>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 11, padding: '3px 8px', borderRadius: 99, background: 'rgba(255,255,255,0.15)', color: '#fff' }}>v2.0</span>
            <button onClick={logout} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', padding: '6px 12px', borderRadius: 8, cursor: 'pointer', fontSize: 13, fontWeight: 500 }}>
              <LogOut size={14} /> Sign out
            </button>
          </div>
        </header>

        {/* Wizard progress bar */}
        <div style={{ height: 3, background: '#e2e8f0' }}>
          {(() => {
            const steps: Record<string, number> = { '/dashboard': 0, '/sprint-config': 1, '/upload': 2, '/escalations': 3, '/risks': 4, '/automation': 5, '/kpis': 6, '/report': 7 }
            const step = steps[pathname] ?? 0
            return step > 0 ? <div style={{ height: '100%', background: 'linear-gradient(90deg,#1e3a5f,#0f6e7a)', width: `${(step / 7) * 100}%`, transition: 'width .3s' }} /> : null
          })()}
        </div>

        <main style={{ flex: 1, overflow: 'auto' }}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
