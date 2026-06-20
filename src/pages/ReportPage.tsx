import { Link } from '@tanstack/react-router'
import { useSprintData, availableDays } from '@/lib/store'
import { FileDown, FileText, FileIcon, ArrowLeft } from 'lucide-react'
import jsPDF from 'jspdf'
import { Document, Packer, Paragraph, Table, TableRow, TableCell, TextRun, HeadingLevel, WidthType, AlignmentType, ShadingType } from 'docx'
import { saveAs } from 'file-saver'

export default function ReportPage() {
  const { data } = useSprintData()
  const totalAvail = data.engineers.reduce((s, e) => s + availableDays(e), 0)
  const a = data.automation
  const k = data.kpis
  const autoPct = a.totalCases > 0 ? (a.automatedCases / a.totalCases * 100) : 0
  const totalRun = a.passed + a.failed + a.skipped
  const passPct = totalRun > 0 ? (a.passed / totalRun * 100) : 0
  const fixRate = k.bugsFound > 0 ? (k.bugsFixed / k.bugsFound * 100) : 0

  const downloadPDF = () => {
    const doc = new jsPDF()
    const M = 14; let y = 18
    const line = (h = 6) => { y += h; if (y > 280) { doc.addPage(); y = 18 } }
    const h1 = (t: string) => { doc.setFont('helvetica','bold'); doc.setFontSize(14); doc.setTextColor(30,58,95); doc.text(t,M,y); doc.setTextColor(0); line(8); doc.setFont('helvetica','normal') }
    const kv = (k: string, v: string) => { doc.setFontSize(10); doc.text(`${k}: ${v}`,M,y); line() }

    doc.setFont('helvetica','bold'); doc.setFontSize(20); doc.setTextColor(30,58,95)
    doc.text(`QA Report — ${data.sprintName}`,M,y); line(8)
    doc.setFontSize(11); doc.setTextColor(100)
    doc.text(`${data.linkMeProduct} · ${data.linkUsProduct}`,M,y); line(10)
    doc.setTextColor(0); doc.setFont('helvetica','normal')

    h1('Sprint Details')
    kv('Start Date', data.startDate||'—'); kv('End Date', data.endDate||'—'); kv('QA Lead', data.qaLead||'—'); kv('Total Available Days', totalAvail.toFixed(1)); line(4)

    h1('Team Capacity')
    doc.setFontSize(9); doc.setFont('helvetica','bold')
    ;['Engineer','Product','Sprint','Leave','Alloc%','Avail'].forEach((t,i) => doc.text(t,M+i*30,y)); line(5); doc.setDrawColor(200); doc.line(M,y,195,y); line(4)
    doc.setFont('helvetica','normal')
    data.engineers.forEach(e => { [e.name||'—',e.product,String(e.sprintDays),String(e.leaveDays),`${e.qaAllocPct}%`,availableDays(e).toFixed(1)].forEach((t,i) => doc.text(t,M+i*30,y)); line() }); line(4)

    h1('Escalations')
    if (!data.escalations.length) { doc.setFontSize(10); doc.text('No escalations recorded.',M,y); line() }
    else data.escalations.forEach((e,i) => { doc.setFont('helvetica','bold'); doc.setFontSize(10); doc.text(`${i+1}. ${e.title||'(untitled)'} — ${e.severity} · ${e.status}`,M,y); line(); doc.setFont('helvetica','normal'); doc.text(`Owner: ${e.owner||'—'} · Raised: ${e.dateRaised||'—'}`,M,y); line(); if(e.notes){doc.text(doc.splitTextToSize(`Notes: ${e.notes}`,180),M,y); line(8)} }); line(4)

    h1('Risks')
    if (!data.risks.length) { doc.setFontSize(10); doc.text('No risks captured.',M,y); line() }
    else data.risks.forEach((r,i) => { doc.setFont('helvetica','bold'); doc.setFontSize(10); doc.text(`${i+1}. ${r.description||'(no description)'}`,M,y); line(); doc.setFont('helvetica','normal'); doc.text(`Impact: ${r.impact} · Likelihood: ${r.likelihood} · Owner: ${r.owner||'—'}`,M,y); line(); if(r.mitigation){doc.text(doc.splitTextToSize(`Mitigation: ${r.mitigation}`,180),M,y); line(8)} }); line(4)

    h1('Automation')
    kv('Framework',a.framework); kv('Coverage',`${autoPct.toFixed(1)}% (${a.automatedCases}/${a.totalCases})`); kv('Run results',`${a.passed} passed · ${a.failed} failed · ${a.skipped} skipped`); kv('Pass rate',`${passPct.toFixed(1)}%`); if(a.notes) kv('Notes',a.notes); line(4)

    h1('Manual KPIs')
    kv('Bugs found',String(k.bugsFound)); kv('Bugs fixed',`${k.bugsFixed} (${fixRate.toFixed(1)}% fix rate)`); kv('Critical bugs',String(k.criticalBugs)); kv('Test cases executed',String(k.testCasesExecuted)); kv('Pass rate',`${k.passRate}%`); kv('Requirements covered',`${k.requirementsCovered}%`); kv('Defect leakage',String(k.defectLeakage)); if(k.notes) kv('Notes',k.notes)

    doc.save(`QA-Report-${data.sprintName.replace(/\s+/g,'-')}.pdf`)
  }

  const downloadDOCX = async () => {
    const head = (txt: string) => new TableCell({ shading: { fill: '1E3A5F', type: ShadingType.CLEAR, color: 'auto' }, children: [new Paragraph({ children: [new TextRun({ text: txt, bold: true, color: 'FFFFFF' })] })] })
    const c = (txt: string) => new TableCell({ children: [new Paragraph(txt)] })
    const H = (text: string) => new Paragraph({ heading: HeadingLevel.HEADING_1, text })
    const P = (text: string) => new Paragraph(text)
    const blank = new Paragraph({ text: ' ' })

    const children: any[] = [
      new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun({ text: `QA Report — ${data.sprintName}`, bold: true })] }),
      P(`${data.linkMeProduct} · ${data.linkUsProduct}`), blank,
      H('Sprint Details'), P(`Start: ${data.startDate||'—'}`), P(`End: ${data.endDate||'—'}`), P(`QA Lead: ${data.qaLead||'—'}`), P(`Available Days: ${totalAvail.toFixed(1)}`), blank,
      H('Team Capacity'),
      new Table({ width: { size: 9000, type: WidthType.DXA }, rows: [
        new TableRow({ children: ['Engineer','Product','Sprint','Leave','Alloc %','Avail'].map(head) }),
        ...data.engineers.map(e => new TableRow({ children: [e.name||'—',e.product,String(e.sprintDays),String(e.leaveDays),`${e.qaAllocPct}%`,availableDays(e).toFixed(1)].map(c) }))
      ] }), blank,
      H('Escalations'),
      ...(data.escalations.length === 0 ? [P('No escalations recorded.')] : data.escalations.flatMap((e,i) => [new Paragraph({ children: [new TextRun({ text: `${i+1}. ${e.title||'(untitled)'} — ${e.severity} · ${e.status}`, bold: true })] }), P(`Owner: ${e.owner||'—'} · ${e.dateRaised||'—'}`), ...(e.notes?[P(`Notes: ${e.notes}`)]:[]) ])), blank,
      H('Risks'),
      ...(data.risks.length === 0 ? [P('No risks captured.')] : data.risks.flatMap((r,i) => [new Paragraph({ children: [new TextRun({ text: `${i+1}. ${r.description||'(no description)'}`, bold: true })] }), P(`Impact: ${r.impact} · Likelihood: ${r.likelihood} · Owner: ${r.owner||'—'}`), ...(r.mitigation?[P(`Mitigation: ${r.mitigation}`)]:[]) ])), blank,
      H('Automation'), P(`Framework: ${a.framework}`), P(`Coverage: ${autoPct.toFixed(1)}%`), P(`Results: ${a.passed} passed · ${a.failed} failed · ${a.skipped} skipped`), P(`Pass rate: ${passPct.toFixed(1)}%`), ...(a.notes?[P(`Notes: ${a.notes}`)]:[]), blank,
      H('Manual KPIs'), P(`Bugs found: ${k.bugsFound}`), P(`Bugs fixed: ${k.bugsFixed} (${fixRate.toFixed(1)}%)`), P(`Critical: ${k.criticalBugs}`), P(`Cases executed: ${k.testCasesExecuted}`), P(`Pass rate: ${k.passRate}%`), P(`Requirements covered: ${k.requirementsCovered}%`), P(`Defect leakage: ${k.defectLeakage}`), ...(k.notes?[P(`Notes: ${k.notes}`)]:[]), blank,
      new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: `Generated ${new Date().toLocaleString()}`, italics: true, color: '808080' })] }),
    ]

    const docx = new Document({ sections: [{ properties: {}, children }] })
    const blob = await Packer.toBlob(docx)
    saveAs(blob, `QA-Report-${data.sprintName.replace(/\s+/g,'-')}.docx`)
  }

  const SI = ({ label, value }: { label: string; value: string }) => (
    <div><div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#94a3b8', marginBottom: 4 }}>{label}</div><div style={{ fontSize: 18, fontWeight: 700, color: '#0f172a' }}>{value}</div></div>
  )

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 14, marginBottom: 24 }}>
        <div><h1 style={h1}>Generate Report</h1><p style={sub}>Review the full sprint summary, then export.</p></div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={downloadDOCX} style={outBtn}><FileText size={15} /> DOCX</button>
          <button onClick={downloadPDF} style={dlBtn}><FileDown size={15} /> PDF</button>
        </div>
      </div>

      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 16, padding: 32 }}>
        <div style={{ borderBottom: '1px solid #e2e8f0', paddingBottom: 20, marginBottom: 28 }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: '#1e3a5f', margin: '0 0 4px' }}>{data.sprintName} — QA Report</h2>
          <p style={{ fontSize: 13, color: '#94a3b8', margin: 0 }}>{data.linkMeProduct} · {data.linkUsProduct}</p>
        </div>

        <Sec title="Sprint Details">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px,1fr))', gap: 20 }}>
            <SI label="Sprint Start" value={data.startDate||'—'} /><SI label="Sprint End" value={data.endDate||'—'} />
            <SI label="QA Lead" value={data.qaLead||'—'} /><SI label="Available Days" value={totalAvail.toFixed(1)} />
          </div>
        </Sec>

        <Sec title="Team Capacity">
          <div style={{ overflowX: 'auto', borderRadius: 8, border: '1px solid #e2e8f0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead style={{ background: '#f8fafc' }}>
                <tr>{['Engineer','Product','Sprint','Leave','Alloc %','Avail'].map(h => <th key={h} style={{ padding: '10px 14px', textAlign: h==='Engineer'||h==='Product'?'left':'right', fontWeight: 600, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#64748b' }}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {data.engineers.map(e => (
                  <tr key={e.id} style={{ borderTop: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '10px 14px', fontWeight: 600 }}>{e.name||<span style={{ color: '#94a3b8' }}>—</span>}</td>
                    <td style={{ padding: '10px 14px' }}>{e.product}</td>
                    <td style={{ padding: '10px 14px', textAlign: 'right' }}>{e.sprintDays}</td>
                    <td style={{ padding: '10px 14px', textAlign: 'right' }}>{e.leaveDays}</td>
                    <td style={{ padding: '10px 14px', textAlign: 'right' }}>{e.qaAllocPct}%</td>
                    <td style={{ padding: '10px 14px', textAlign: 'right', fontWeight: 700 }}>{availableDays(e).toFixed(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Sec>

        <Sec title={`Escalations (${data.escalations.length})`}>
          {data.escalations.length === 0 ? <p style={{ color: '#94a3b8', fontSize: 13 }}>No escalations recorded.</p> : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {data.escalations.map((e,i) => (
                <div key={e.id} style={{ border: '1px solid #e2e8f0', borderRadius: 8, padding: '12px 16px' }}>
                  <div style={{ fontWeight: 700 }}>{i+1}. {e.title||'(untitled)'} <span style={{ fontWeight: 400, color: '#94a3b8', fontSize: 12 }}>— {e.severity} · {e.status}</span></div>
                  <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 3 }}>Owner: {e.owner||'—'} · Raised: {e.dateRaised||'—'}</div>
                  {e.notes && <div style={{ fontSize: 13, marginTop: 6 }}>{e.notes}</div>}
                </div>
              ))}
            </div>
          )}
        </Sec>

        <Sec title={`Risks (${data.risks.length})`}>
          {data.risks.length === 0 ? <p style={{ color: '#94a3b8', fontSize: 13 }}>No risks captured.</p> : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {data.risks.map((r,i) => (
                <div key={r.id} style={{ border: '1px solid #e2e8f0', borderRadius: 8, padding: '12px 16px' }}>
                  <div style={{ fontWeight: 700 }}>{i+1}. {r.description||'(no description)'}</div>
                  <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 3 }}>Impact: {r.impact} · Likelihood: {r.likelihood} · Owner: {r.owner||'—'}</div>
                  {r.mitigation && <div style={{ fontSize: 13, marginTop: 6 }}><span style={{ fontWeight: 600 }}>Mitigation:</span> {r.mitigation}</div>}
                </div>
              ))}
            </div>
          )}
        </Sec>

        <Sec title="Automation">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px,1fr))', gap: 20 }}>
            <SI label="Framework" value={a.framework} /><SI label="Coverage" value={`${autoPct.toFixed(1)}%`} />
            <SI label="Pass Rate" value={`${passPct.toFixed(1)}%`} /><SI label="Passed" value={String(a.passed)} />
            <SI label="Failed" value={String(a.failed)} /><SI label="Skipped" value={String(a.skipped)} />
          </div>
          {a.notes && <p style={{ fontSize: 13, color: '#94a3b8', marginTop: 14 }}>{a.notes}</p>}
        </Sec>

        <Sec title="Manual KPIs">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px,1fr))', gap: 20 }}>
            <SI label="Bugs Found" value={String(k.bugsFound)} /><SI label="Bugs Fixed" value={`${k.bugsFixed} (${fixRate.toFixed(1)}%)`} />
            <SI label="Critical Bugs" value={String(k.criticalBugs)} /><SI label="Cases Executed" value={String(k.testCasesExecuted)} />
            <SI label="Pass Rate" value={`${k.passRate}%`} /><SI label="Requirements Covered" value={`${k.requirementsCovered}%`} />
            <SI label="Defect Leakage" value={String(k.defectLeakage)} />
          </div>
          {k.notes && <p style={{ fontSize: 13, color: '#94a3b8', marginTop: 14 }}>{k.notes}</p>}
        </Sec>

        <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: 16, textAlign: 'right', fontSize: 12, color: '#94a3b8', fontStyle: 'italic' }}>Generated {new Date().toLocaleString()}</div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 24 }}>
        <Link to="/kpis" style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#fff', color: '#1e3a5f', padding: '11px 22px', borderRadius: 10, textDecoration: 'none', fontWeight: 700, fontSize: 14, border: '1px solid #e2e8f0' }}><ArrowLeft size={15} /> Manual KPIs</Link>
      </div>
    </div>
  )
}

function Sec({ title, children }: { title: string; children: React.ReactNode }) {
  return <section style={{ marginBottom: 28 }}><h3 style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#1e3a5f', marginBottom: 14 }}>{title}</h3>{children}</section>
}

const h1: React.CSSProperties = { fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em', color: '#0f172a', margin: 0 }
const sub: React.CSSProperties = { color: '#64748b', fontSize: 14, margin: '4px 0 0' }
const dlBtn: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: 6, background: 'linear-gradient(135deg,#1e3a5f,#0f6e7a)', color: '#fff', padding: '10px 20px', borderRadius: 9, border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: 14 }
const outBtn: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: 6, background: '#fff', color: '#1e3a5f', padding: '10px 20px', borderRadius: 9, border: '1px solid #e2e8f0', cursor: 'pointer', fontWeight: 700, fontSize: 14 }
