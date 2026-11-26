import { useState } from 'react'
import type { PanelTab } from './FloatingPanel'
import { Calc, Grid, Note, NumInput } from './PanelParts'

/** Formula sheet for the few chapters that ask you to calculate something. */

function CyclomaticCalc() {
  const [e, setE] = useState(10)
  const [n, setN] = useState(9)
  return (
    <Calc>
      <NumInput label="edges" value={e} onChange={setE} step={1} min={0} />
      <NumInput label="nodes" value={n} onChange={setN} step={1} min={1} />
      <span>
        C = {e} − {n} + 2 = <b>{e - n + 2}</b>
      </span>
    </Calc>
  )
}

function AvailabilityCalc() {
  const [mttf, setMttf] = useState(300)
  const [mttr, setMttr] = useState(1)
  const a = (mttf / (mttf + mttr)) * 100
  return (
    <Calc>
      <NumInput label="MTTF" value={mttf} onChange={setMttf} step={1} min={0} />
      <NumInput label="MTTR" value={mttr} onChange={setMttr} step={0.5} min={0} />
      <span>
        A = <b>{a.toFixed(2)}%</b> · MTBF = <b>{mttf + mttr}</b>
      </span>
    </Calc>
  )
}

export const FORMULA_TABS: PanelTab[] = [
  {
    id: 'testing',
    label: 'Testing',
    render: () => (
      <>
        <Note>Cyclomatic complexity = จำนวน independent path ขั้นต่ำ = จำนวน test case ของ basis path</Note>
        <Grid
          corner="สูตร"
          cols={['ใช้ทำอะไร']}
          rows={[
            { label: 'C = E − N + 2', cells: ['edges − nodes + 2'] },
            { label: 'C = R + 1', cells: ['regions (พื้นที่ปิด) + 1'] },
            { label: 'C = P + 1', cells: ['predicate (decision) nodes + 1'] },
            { label: 'BVA 1 ตัวแปร', cells: ['7 ค่า: min−, min, min+, nom, max−, max, max+'] },
            { label: 'BVA n ตัวแปร', cells: ['ตรึงตัวอื่นที่ nom → 6n + 1 เคส'] },
            { label: 'Decision table', cells: ['rules สูงสุด = 2^(จำนวน condition แบบ T/F)'] },
          ]}
        />
        <CyclomaticCalc />
      </>
    ),
  },
  {
    id: 'ops',
    label: 'Ops / SRE',
    render: () => (
      <>
        <Grid
          corner="สูตร"
          cols={['ความหมาย']}
          rows={[
            { label: 'Error budget', cells: ['100% − SLO'] },
            { label: '30 วัน', cells: ['43,200 นาที → 0.1% = 43.2 นาที'] },
            { label: 'A_total', cells: ['A₁ × A₂ × … (ต่ออนุกรม)'] },
            { label: 'SCI', cells: ['((E × I) + M) / R'] },
          ]}
        />
      </>
    ),
  },
  {
    id: 'sqa',
    label: 'SQA',
    render: () => (
      <>
        <Grid
          corner="Metric"
          cols={['สูตร']}
          rows={[
            { label: 'Availability', cells: ['MTTF / (MTTF + MTTR) × 100%'] },
            { label: 'Reliability', cells: ['MTBF = MTTF + MTTR'] },
            { label: 'DRE', cells: ['E / (E + D)  (E ก่อนส่งมอบ, D หลังส่งมอบ)'] },
            { label: 'Integrity', cells: ['Σ [1 − threat × (1 − security)]'] },
            { label: 'Correctness', cells: ['defects / KLOC'] },
            { label: 'Maintainability', cells: ['MTTC (mean time to change)'] },
          ]}
        />
        <AvailabilityCalc />
      </>
    ),
  },
]
