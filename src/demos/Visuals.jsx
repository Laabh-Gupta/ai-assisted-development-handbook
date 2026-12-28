import { useEffect, useState, useRef } from 'react'
import { Pause, Play } from 'lucide-react'
import { Slider, Toggle, Options, Notice, useReducedMotion } from './Controls'
import ChapterArt from '../ChapterArt'

export function Waveform() {
  const [time, tick] = useState(0)
  const [active, start] = useState(false)
  const [sound, choose] = useState('Voice')
  const reduced = useReducedMotion()
  useEffect(() => {
    if (!active) return
    const timer = setInterval(() => tick((t) => t + 1), 100)
    return () => clearInterval(timer)
  }, [active])
  const bars = Array.from({ length: 60 }, (_, i) => {
    const x = (reduced ? 0 : time) + i
    const height = Math.abs(Math.sin(x * 0.21) * Math.cos(x * 0.44) * Math.cos(x * 0.017))
    return sound === 'Peak' && x % 35 < 8 ? 98 : sound === 'Silence' ? 3 : 5 + height * 88
  })
  return (
    <>
      <div className="sample">
        <div className="lab-between">
          <b>Sample signal</b>
          <span className="mono">{(time / 10).toFixed(1)} s</span>
        </div>
        <div className="waveform" aria-hidden="true">
          {bars.map((amplitude, i) => (
            <span
              key={i}
              style={{
                height: amplitude + '%',
                background: amplitude > 95 ? 'var(--error)' : undefined,
              }}
            />
          ))}
        </div>
        <div className="lab-between">
          <button className="btn primary" onClick={() => start(!active)}>
            {active ? <Pause size={16} /> : <Play size={16} />}
            {active ? 'Pause' : 'Play signal'}
          </button>
          <Notice>
            {active ? 'Playing' : time ? 'Paused' : 'Ready'} · {sound}
          </Notice>
        </div>
      </div>
      <Options
        label="Signal"
        values={['Voice', 'Silence', 'Peak']}
        selected={sound}
        choose={choose}
      />
      <small>
        No microphone access required.
        {reduced ? ' The waveform stays still with reduced motion.' : ''}
      </small>
    </>
  )
}
const activity = Array.from({ length: 84 }, (_, i) => {
  const n = (i * 41 + i * i * 3) % 17
  const date = new Date(Date.UTC(2026, 5, 1 + i)).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  })
  const count = i === 9 || i === 60 ? null : i % 7 >= 5 ? 0 : n
  return {
    date,
    count,
    label:
      date +
      ' · ' +
      (count === null
        ? 'Missing data'
        : count + ' ' + (count === 1 ? 'ticket' : 'tickets') + ' closed'),
  }
})
export function Heatmap() {
  const [day, choose] = useState(31)
  const [table, display] = useState(false)
  const cells = useRef([])
  return (
    <div className="sample">
      <div className="lab-between">
        <b>Tickets closed</b>
        <small>12 weeks · UTC</small>
      </div>
      {table ? (
        <div className="country-list" tabIndex="0">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Closed</th>
              </tr>
            </thead>
            <tbody>
              {activity.map(({ date, count }) => (
                <tr key={date}>
                  <td>{date}</td>
                  <td>{count ?? 'Missing'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <>
          <div
            className="heatmap"
            role="group"
            aria-label="Daily activity. Use arrow keys to change day."
          >
            {activity.map(({ label, count }, i) => {
              const level = count === null ? null : count === 0 ? 0 : Math.ceil(count / 4)
              return (
                <button
                  key={i}
                  ref={(el) => {
                    cells.current[i] = el
                  }}
                  tabIndex={day === i ? 0 : -1}
                  aria-label={label}
                  title={label}
                  aria-pressed={day === i}
                  onClick={() => choose(i)}
                  onKeyDown={(e) => {
                    const delta = { ArrowLeft: -7, ArrowRight: 7, ArrowDown: 1, ArrowUp: -1 }[e.key]
                    if (delta) {
                      e.preventDefault()
                      const next = Math.max(0, Math.min(83, i + delta))
                      choose(next)
                      cells.current[next].focus()
                    }
                  }}
                  style={{ '--level': (level || 0) * 24 + '%' }}
                >
                  {level === null ? '–' : ''}
                </button>
              )
            })}
          </div>
          <div className="lab-between">
            <small>Light to dark · 0 to 16</small>
            <small>– Missing</small>
          </div>
          <Notice>{activity[day].label}</Notice>
        </>
      )}
      <Toggle checked={table} set={display}>
        Show as a table
      </Toggle>
    </div>
  )
}
export function Scores() {
  const [scores, setScores] = useState([96, 84, 89])
  const [missing, setMissing] = useState(false)
  return (
    <div className="sample">
      <div className="lab-between">
        <strong>Typing practice</strong>
        <small>56 words / minute</small>
      </div>
      {['Accuracy', 'Punctuation', 'Capitalisation'].map((name, i) =>
        missing && i === 2 ? (
          <div key={name} className="lab-between">
            <span>{name}</span>
            <small>No score</small>
          </div>
        ) : (
          <Slider
            key={name}
            label={name}
            value={scores[i]}
            min={0}
            max={100}
            set={(v) => setScores(scores.map((old, j) => (i === j ? v : old)))}
            suffix="%"
          />
        ),
      )}
      <Toggle checked={missing} set={setMissing}>
        Hide the last score
      </Toggle>
    </div>
  )
}
export function Ring() {
  const [rows, setRows] = useState(750)
  const [unknown, setUnknown] = useState(false)
  return (
    <>
      <div className="sample ring-card">
        <div
          className="ring"
          role="progressbar"
          aria-label="Rows read"
          aria-valuemin={0}
          aria-valuemax={1000}
          aria-valuenow={unknown ? undefined : rows}
        >
          <svg viewBox="0 0 120 120" aria-hidden="true" className={unknown ? 'spinning' : ''}>
            <circle cx="60" cy="60" r="52" stroke="var(--line)" />
            <circle
              cx="60"
              cy="60"
              r="52"
              stroke="var(--blue)"
              pathLength="1000"
              strokeDasharray={(unknown ? 210 : rows) + ' 1000'}
              strokeLinecap={rows ? 'round' : 'butt'}
            />
          </svg>
          <strong>{unknown ? 'Reading' : rows / 10 + '%'}</strong>
        </div>
        <p>
          {unknown
            ? 'Reading rows · Total unknown'
            : rows.toLocaleString('en-US') + ' of 1,000 rows read'}
        </p>
      </div>
      <Slider
        label="Rows read"
        disabled={unknown}
        min={0}
        max={1000}
        step={10}
        value={rows}
        set={setRows}
      />
      <Toggle checked={unknown} set={setUnknown}>
        Total unknown
      </Toggle>
    </>
  )
}
export function Glow() {
  const [active, setActive] = useState(0)
  return (
    <>
      <div className="glow-list">
        {['Design', 'Code', 'Data'].map((name, i) => (
          <button
            key={name}
            aria-pressed={active === i}
            onClick={() => setActive(i)}
            data-ink={['ui-design', 'frontend', 'databases'][i]}
            onPointerMove={(e) => {
              const bounds = e.currentTarget.getBoundingClientRect()
              e.currentTarget.style.setProperty('--x', e.clientX - bounds.left + 'px')
              e.currentTarget.style.setProperty('--y', e.clientY - bounds.top + 'px')
            }}
          >
            <ChapterArt id={['ui-design', 'frontend', 'databases'][i]} />
            {name}
          </button>
        ))}
      </div>
      <Notice>Selected template · {['Design', 'Code', 'Data'][active]}</Notice>
    </>
  )
}
