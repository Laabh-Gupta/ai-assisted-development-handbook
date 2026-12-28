import { useState } from 'react'
import {
  Check,
  ChevronRight,
  Columns2,
  ListFilter,
  SlidersHorizontal,
  Terminal,
} from 'lucide-react'
import { Options, Slider, Toggle } from './Controls'
import { exercises } from './exercises/index.js'
import './practice.css'
import { figures } from './figures/index.js'

function Field({ spec, value, set }) {
  if (spec.kind === 'range') return <Slider {...spec} value={value} set={set} />
  if (spec.kind === 'flag')
    return (
      <Toggle checked={value} set={set}>
        {spec.label}
      </Toggle>
    )
  if (spec.choices.join('').length <= 34) {
    return (
      <div className="practice-choice">
        <span>{spec.label}</span>
        <Options label={spec.label} values={spec.choices} selected={value} choose={set} />
      </div>
    )
  }
  return (
    <label className="practice-choice">
      {spec.label}
      <select value={value} onChange={(e) => set(e.target.value)}>
        {spec.choices.map((v) => (
          <option key={v}>{v}</option>
        ))}
      </select>
    </label>
  )
}

function Ticket({ report }) {
  return (
    <div
      className="proof-ticket"
      style={{ fontSize: report.Body, lineHeight: report['Line height'] }}
    >
      <div>Workshop 04</div>
      <strong style={{ fontSize: report.Title }}>Make a print</strong>
      <span>Saturday · Studio B</span>
    </div>
  )
}

function Card({ report }) {
  return (
    <div
      className="proof-card"
      style={{
        padding: report.Padding,
        gap: report.Gap,
        background: report.Surface,
        color: report.Text,
      }}
    >
      <span>Studio membership</span>
      <strong>Saturday mornings</strong>
      <span style={{ background: report.Accent || report.Badge, color: report.Surface || '#fff' }}>
        {report.Label || 'Reserve a place'}
      </span>
    </div>
  )
}

function CompareBars({ caption, left, right }) {
  const high = Math.max(left, right, 1)
  return (
    <div className="practice-bars" aria-hidden="true">
      {[left, right].map((value, i) => (
        <div key={i}>
          <span>{caption[i]}</span>
          <div>
            <i style={{ width: (value / high) * 100 + '%' }} />
          </div>
          <b>{value}</b>
        </div>
      ))}
    </div>
  )
}

function Proof({ id, report, values }) {
  const Figure = figures[id]
  if (Figure)
    return (
      <div className="skill-figure" aria-hidden="true">
        <Figure values={values} report={report} />
      </div>
    )
  switch (id) {
    case 'typography-and-visual-hierarchy':
      return <Ticket report={report} />
    case 'design-tokens':
    case 'expo-design-systems':
      return <Card report={report} />
    case 'responsive-container-layouts':
      return (
        <div
          className="proof-layout"
          style={{
            width: Math.max(50, (values[0] / 680) * 100) + '%',
            flexDirection: values[0] >= values[1] ? 'row' : 'column',
          }}
        >
          <i />
          <div>
            Field notes<strong>Grid paper</strong>18 credits
          </div>
        </div>
      )
    case 'kpi-dashboard-design':
      return <CompareBars caption={['Previous', 'Current']} left={values[1]} right={values[0]} />
    case 'data-storytelling':
      return <CompareBars caption={['Previous', 'Current']} left={values[0]} right={values[1]} />
    case 'prototype-a-risky-interaction':
      return <CompareBars caption={['Drawer', 'Page']} left={values[0]} right={values[1]} />
    case 'react-request-waterfalls':
      return (
        <CompareBars
          caption={['Serial', 'Actual']}
          left={values[0] + values[1]}
          right={parseInt(report.Elapsed, 10)}
        />
      )
    default:
      return null
  }
}

export function Practice({ id }) {
  const { fields, title, run, group } = exercises[id]
  const initial = fields.map((field) => field.initial)
  const [values, setValues] = useState(initial)
  const [compare, setCompare] = useState(false)
  const report = run(...values)
  const original = run(...initial)
  const rows = Object.entries(report)
  const changed = rows.filter(([key, value]) => original[key] !== value).length
  return (
    <section className="practice" aria-label={title + ' exercise'}>
      <div className="practice-header">
        <span>
          <Terminal size={18} aria-hidden="true" />
          {group}
        </span>
        <button type="button" aria-pressed={compare} onClick={() => setCompare(!compare)}>
          <Columns2 size={15} aria-hidden="true" />
          Compare with start
        </button>
      </div>
      <div className="practice-grid">
        <div className="practice-input">
          <span className="practice-kicker">
            <SlidersHorizontal size={15} aria-hidden="true" />
            Try a scenario
          </span>
          <h3>{title}</h3>
          {fields.map((field, i) => (
            <Field
              key={field.label}
              spec={field}
              value={values[i]}
              set={(value) =>
                setValues((previous) => previous.map((old, n) => (i === n ? value : old)))
              }
            />
          ))}
        </div>
        <div className="practice-output">
          <div className="practice-kicker">
            <ListFilter size={15} aria-hidden="true" />
            Result
            {changed > 0 && (
              <span>
                <Check size={14} aria-hidden="true" />
                {changed} changed
              </span>
            )}
          </div>
          <Proof id={id} values={values} report={report} />
          <div role="status" aria-atomic="true">
            <dl>
              {rows.map(([key, value]) => (
                <div key={key}>
                  <dt>{key}</dt>
                  <dd>
                    {compare && original[key] !== value && (
                      <span className="practice-old">
                        Start · {String(original[key])}
                        <ChevronRight size={15} aria-hidden="true" />
                      </span>
                    )}
                    <span>{String(value)}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
