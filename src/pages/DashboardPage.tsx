import { Link } from '@tanstack/react-router'
import { useSprintData, availableDays } from '@/lib/store'
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Bug, CheckCircle2, Cpu, AlertTriangle, Users, TrendingDown, TrendingUp, Zap, FileText, Eye } from 'lucide-react'

const HISTORY = [
  { sprint: 'S1', bugsFound: 32, bugsFixed: 28, leaked: 3, coverage: 42, passed: 156, failed: 18 },
  { sprint: 'S2', bugsFound: 41, bugsFixed: 36, leaked: 2, coverage: 51, passed: 198, failed: 12 },
  { sprint: 'S3', bugsFound: 38, bugsFixed: 35, leaked: 1, coverage: 58, passed: 241, failed: 9 },
  { sprint: 'S4', bugsFound: 26, bugsFixed: 19, leaked: 0, coverage: 64, passed: 278, failed: 7 },
]
const SEV = [{ name: 'Critical', value: 19, color: '#ef4444' }, { name: 'High', value: 34, color: '#f97316' }, { name: 'Medium', value: 52, color: '#eab308' }, { name: 'Low', value: 32, color: '#22c55e' }]
const WEEKLY = [{ day: 'Mon', manual: 45, auto: 62 }, { day: 'Tue', manual: 52, auto: 58 }, { day: 'Wed', manual: 38, auto: 71 }, { day: 'Thu', manual: 61, auto: 65 }, { day: 'Fri', manual: 44, auto: 73 }]
const ACTIVITY = [
  { user: 'SS', name: 'Sheihulakbar S', action: 'raised escalation', detail: 'Payment gateway timeout', time: '10m ago', type: 'esc' },
  { user: 'PR', name: 'Priya R', action: 'closed bug', detail: 'LU-2847 — Resume parser null ref', time: '32m ago', type: 'bug' },
  { user: 'AM', name: 'Arjun M', action: 'completed test run', detail: '124 passed, 3 failed', time: '1 hr ago', type: 'test' },
  { user: 'FK', name: 'Fatima K', action: 'resolved escalation', detail: 'Candidate search cache', time: '2 hr ago', type: 'esc' },
  { user: 'RT', name: 'Ravi T', action: 'reported bug', detail: 'LM-1092 — Filter reset', time: '3 hr ago', type: 'bug' },
  { user: 'SY', name: 'System', action: 'automation suite done', detail: '278 passed, 7 failed, 4 skipped', time: '4 hr ago', type: 'auto' },
]

function Tip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 8, padding: '10px 14px', fontSize: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
      <div style={{ fontWeight: 700, marginBottom: 4 }}>{label}</div>
      {payload.map((p: any, i: number) => <div key={i} style={{ display: 'flex', gap: 6, alignItems: 'center' }}><span style={{ width: 8, height: 8, borderRadius: '50%', background: p.color, display: 'inline-block' }} /><span style={{ color: '#64748b' }}>{p.name}:</span><b>{p.value}</b></div>)}
    </div>
  )
}

export default function DashboardPage() {
  const { data } = useSprintData()
  const totalAvail = data.engineers.reduce((s, e) => s + availableDays(e), 0)
  const k = data.kpis
  const fixRate = k.bugsFound > 0 ? ((k.bugsFixed / k.bugsFound) * 100).toFixed(0) : '86'
  const openEsc = data.escalations.filter(e => e.status !== 'Resolved').length || 3
  const sprintName = data.sprintName || 'Sprint 4'
  const qaLead = data.qaLead || 'Sheihulakbar S'

  const SAMPLE_ESC = data.escalations.length > 0 ? data.escalations.slice(0, 4) : [
    { id: '1', title: 'Payment gateway timeout on peak hours', severity: 'Critical' as const, status: 'Open' as const, owner: 'Sheihulakbar S', dateRaised: '2026-06-18', notes: '' },
    { id: '2', title: 'Resume parser fails on PDF v2.0 format', severity: 'High' as const, status: 'In Progress' as const, owner: 'Priya R', dateRaised: '2026-06-17', notes: '' },
    { id: '3', title: 'SSO redirect loop on Safari 18', severity: 'High' as const, status: 'Open' as const, owner: 'Arjun M', dateRaised: '2026-06-19', notes: '' },
    { id: '4', title: 'Candidate search returns stale cache', severity: 'Medium' as const, status: 'Resolved' as const, owner: 'Fatima K', dateRaised: '2026-06-15', notes: '' },
  ]

  const sevColor: any = { Critical: { bg: '#fef2f2', text: '#dc2626' }, High: { bg: '#fff7ed', text: '#ea580c' }, Medium: { bg: '#fefce8', text: '#ca8a04' }, Low: { bg: '#f0fdf4', text: '#16a34a' } }
  const statColor: any = { Open: { bg: '#fef2f2', text: '#dc2626' }, 'In Progress': { bg: '#fefce8', text: '#ca8a04' }, Resolved: { bg: '#f0fdf4', text: '#16a34a' } }
  const avColor: any = { bug: { bg: '#fef2f2', color: '#dc2626' }, esc: { bg: '#fefce8', color: '#ca8a04' }, auto: { bg: '#ecfeff', color: '#0891b2' }, test: { bg: '#eff6ff', color: '#2563eb' } }

  return (
    <div style={{ padding: 24, maxWidth: 1400, margin: '0 auto' }}>
      {/* Sprint Banner */}
      <div style={{ background: 'linear-gradient(135deg,#1e3a5f,#0f6e7a)', borderRadius: 16, padding: '24px 32px', marginBottom: 20, color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.75 }}>Active Sprint</div>
          <h1 style={{ fontSize: 32, fontWeight: 900, margin: '4px 0 4px', letterSpacing: '-0.02em' }}>{sprintName}</h1>
          <div style={{ fontSize: 13, opacity: 0.85 }}>{data.startDate || '2026-06-16'} → {data.endDate || '2026-06-27'} · Lead: {qaLead}</div>
        </div>
        <div style={{ display: 'flex', gap: 28 }}>
          {[['Days Left', '6'], ['Capacity', `${totalAvail > 0 ? totalAvail.toFixed(0) : '38'}d`], ['Completion', '68%']].map(([l, v]) => (
            <div key={l} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.08em', opacity: 0.7 }}>{l}</div>
              <div style={{ fontSize: 28, fontWeight: 900, marginTop: 2 }}>{v}</div>
            </div>
          ))}
        </div>
        <Link to="/sprint-config" style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', padding: '10px 20px', borderRadius: 10, textDecoration: 'none', fontWeight: 600, fontSize: 14, display: 'flex', alignItems: 'center', gap: 6, border: '1px solid rgba(255,255,255,0.2)' }}>
          <Zap size={15} /> New Report
        </Link>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 14, marginBottom: 20 }}>
        {[
          { icon: <Bug size={18} color="#dc2626" />, label: 'Bugs Found', value: '26', change: '-31.6%', good: true },
          { icon: <CheckCircle2 size={18} color="#16a34a" />, label: 'Fix Rate', value: `${fixRate}%`, change: '+2.4%', good: true },
          { icon: <Cpu size={18} color="#0891b2" />, label: 'Auto Coverage', value: '64%', change: '+10.3%', good: true },
          { icon: <AlertTriangle size={18} color="#ca8a04" />, label: 'Open Escalations', value: String(openEsc), change: '↑ needs action', good: false },
          { icon: <Users size={18} color="#7c3aed" />, label: 'Team Size', value: String(data.engineers.length || 5), change: 'engineers', good: null },
          { icon: <TrendingDown size={18} color="#16a34a" />, label: 'Defect Leakage', value: '0', change: '↓ 100% vs S3', good: true },
        ].map(c => (
          <div key={c.label} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '16px 18px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}><span style={{ fontSize: 11, color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{c.label}</span>{c.icon}</div>
            <div style={{ fontSize: 28, fontWeight: 900, letterSpacing: '-0.02em', color: '#0f172a' }}>{c.value}</div>
            <div style={{ fontSize: 11, marginTop: 4, color: c.good === true ? '#16a34a' : c.good === false ? '#dc2626' : '#64748b', fontWeight: 600 }}>{c.change}</div>
          </div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: 16, marginBottom: 16 }}>
        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#1e3a5f', marginBottom: 3 }}>Bug Trend</div>
          <div style={{ fontSize: 11, color: '#94a3b8', marginBottom: 14 }}>Found vs Fixed across sprints</div>
          <div style={{ display: 'flex', gap: 14, marginBottom: 12, flexWrap: 'wrap' }}>
            {[['Found','#ef4444'],['Fixed','#22c55e'],['Leaked','#eab308']].map(([l,c]) => <span key={l} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11 }}><span style={{ width: 10, height: 10, borderRadius: 2, background: c, display: 'inline-block' }} /><span style={{ color: '#64748b' }}>{l}</span></span>)}
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={HISTORY} barGap={3}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="sprint" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} />
              <Tooltip content={<Tip />} />
              <Bar dataKey="bugsFound" fill="#ef4444" radius={[4,4,0,0]} name="Found" />
              <Bar dataKey="bugsFixed" fill="#22c55e" radius={[4,4,0,0]} name="Fixed" />
              <Bar dataKey="leaked" fill="#eab308" radius={[4,4,0,0]} name="Leaked" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#1e3a5f', marginBottom: 3 }}>Severity Distribution</div>
          <div style={{ fontSize: 11, color: '#94a3b8', marginBottom: 14 }}>All sprints combined</div>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={SEV} cx="50%" cy="50%" innerRadius={45} outerRadius={75} paddingAngle={3} dataKey="value">
                {SEV.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip content={<Tip />} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
            {SEV.map(s => <span key={s.name} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11 }}><span style={{ width: 8, height: 8, borderRadius: '50%', background: s.color, display: 'inline-block' }} /><span style={{ color: '#94a3b8' }}>{s.name}</span><b style={{ color: '#0f172a' }}>{s.value}</b></span>)}
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#1e3a5f', marginBottom: 3 }}>Automation Coverage Growth</div>
          <div style={{ fontSize: 11, color: '#94a3b8', marginBottom: 14 }}>Sprint over sprint</div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={HISTORY}>
              <defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#0f6e7a" stopOpacity={0.25}/><stop offset="95%" stopColor="#0f6e7a" stopOpacity={0}/></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="sprint" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} domain={[0, 100]} />
              <Tooltip content={<Tip />} />
              <Area type="monotone" dataKey="coverage" stroke="#0f6e7a" fill="url(#cg)" strokeWidth={2.5} name="Coverage %" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#1e3a5f', marginBottom: 3 }}>Test Execution This Week</div>
          <div style={{ fontSize: 11, color: '#94a3b8', marginBottom: 14 }}>Manual vs Automated</div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={WEEKLY}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} />
              <Tooltip content={<Tip />} />
              <Bar dataKey="manual" fill="#7c3aed" radius={[4,4,0,0]} name="Manual" />
              <Bar dataKey="auto" fill="#0891b2" radius={[4,4,0,0]} name="Automated" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: 16, marginBottom: 16 }}>
        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div><div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#1e3a5f' }}>Active Escalations</div><div style={{ fontSize: 11, color: '#94a3b8', marginTop: 2 }}>4 total · {openEsc} open</div></div>
            <Link to="/escalations" style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#1e3a5f', textDecoration: 'none', fontWeight: 600, padding: '5px 10px', border: '1px solid #e2e8f0', borderRadius: 7 }}><Eye size={13} /> View All</Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {SAMPLE_ESC.map(e => (
              <div key={e.id} style={{ background: '#f8fafc', borderRadius: 8, padding: '11px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, border: '1px solid #e2e8f0' }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{e.title}</div>
                  <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 2 }}>{e.owner} · {e.dateRaised}</div>
                </div>
                <div style={{ display: 'flex', gap: 5, flexShrink: 0 }}>
                  <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 99, background: sevColor[e.severity]?.bg, color: sevColor[e.severity]?.text }}>{e.severity}</span>
                  <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 99, background: statColor[e.status]?.bg, color: statColor[e.status]?.text }}>{e.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#1e3a5f', marginBottom: 3 }}>Recent Activity</div>
          <div style={{ fontSize: 11, color: '#94a3b8', marginBottom: 12 }}>Live feed</div>
          <div>
            {ACTIVITY.map((a, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, padding: '10px 0', borderBottom: i < ACTIVITY.length - 1 ? '1px solid #f1f5f9' : 'none', alignItems: 'flex-start' }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 800, flexShrink: 0, background: avColor[a.type]?.bg, color: avColor[a.type]?.color }}>{a.user}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12 }}><span style={{ fontWeight: 700 }}>{a.name}</span> <span style={{ color: '#64748b' }}>{a.action}</span></div>
                  <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{a.detail}</div>
                </div>
                <span style={{ fontSize: 10, color: '#94a3b8', whiteSpace: 'nowrap', flexShrink: 0, marginTop: 2 }}>{a.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 20 }}>
        <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#1e3a5f', marginBottom: 14 }}>Quick Actions</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12 }}>
          {[
            { to: '/sprint-config', icon: '⚡', label: 'Configure Sprint', desc: 'Set up team & dates' },
            { to: '/escalations', icon: '⚠️', label: 'Log Escalation', desc: 'Capture blockers' },
            { to: '/automation', icon: '🤖', label: 'Update Automation', desc: 'Track coverage' },
            { to: '/report', icon: '📄', label: 'Generate Report', desc: 'Export PDF / DOCX' },
          ].map(q => (
            <Link key={q.to} to={q.to} style={{ textDecoration: 'none', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: '14px 16px', display: 'block', transition: 'all .15s', color: '#0f172a' }}>
              <div style={{ fontSize: 22, marginBottom: 8 }}>{q.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>{q.label}</div>
              <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 2 }}>{q.desc}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
