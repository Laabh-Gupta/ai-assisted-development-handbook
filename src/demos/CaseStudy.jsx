import { useState } from 'react'
import { ArrowRight, CheckCircle2, CircleAlert } from 'lucide-react'
import { flows } from '../flows'
import { Slider, Toggle, Options } from './Controls'
import { cases } from './cases/index'
import './case.css'

function Control({ spec, value, set }) {
  const { label, kind, choices, min, max, step, suffix } = spec
  if (kind === 'flag')
    return (
      <Toggle checked={value} set={set}>
        {label}
      </Toggle>
    )
  if (kind === 'range') return <Slider {...{ label, value, set, min, max, step, suffix }} />
  if (kind === 'choice')
    return (
      <div className="case-select">
        <span>{label}</span>
        <Options label={label} values={choices} selected={value} choose={set} />
      </div>
    )
  return (
    <label>
      {label}
      <input
        autoComplete="off"
        value={value}
        maxLength={160}
        onChange={(e) => set(e.target.value)}
      />
    </label>
  )
}

export function CaseStudy({ id }) {
  const { title, inputs, evaluate } = cases[id]
  const [values, setValues] = useState(() => inputs.map((s) => s.initial))
  const result = evaluate(...values)
  const Signal = result.blocked ? CircleAlert : CheckCircle2
  return (
    <section className="case-study" aria-label={title}>
      <div className="case-path" aria-label="Example steps" role="group">
        {flows[id].map((step, i) => (
          <div key={step}>
            <span className="step-digit">{i + 1}</span>
            {step}
            {i < 2 && <ArrowRight size={15} />}
          </div>
        ))}
      </div>
      <div className="case-work">
        <div className="case-controls">
          <h3>{title}</h3>
          {inputs.map((spec, i) => (
            <Control
              key={spec.label}
              spec={spec}
              value={values[i]}
              set={(value) => setValues((prev) => prev.map((v, n) => (n === i ? value : v)))}
            />
          ))}
        </div>
        <div className={'case-result' + (result.blocked ? ' held' : '')}>
          <div className="case-caption">
            <Signal size={17} /> {result.blocked ? 'Check this' : 'Result'}
          </div>
          <div role="status" aria-atomic="true">
            <strong>{result.title}</strong>
            <p>{result.description}</p>
          </div>
          {result.bars && (
            <div className="case-bars">
              {result.bars.map(([name, pct]) => (
                <div key={name}>
                  <span>{name}</span>
                  <div>
                    <i style={{ width: Math.max(0, Math.min(100, pct)) + '%' }} />
                  </div>
                  <span>{Math.round(pct * 10) / 10}%</span>
                </div>
              ))}
            </div>
          )}
          <dl>
            {result.rows.map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          {result.snippet && <code>{result.snippet}</code>}
        </div>
      </div>
    </section>
  )
}
