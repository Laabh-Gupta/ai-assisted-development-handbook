import { useEffect, useState, useRef, useId } from 'react'
import {
  Pause,
  Play,
  AudioLines,
  Check,
  FileSpreadsheet,
  RotateCcw,
  TrendingUp,
} from 'lucide-react'
import { Toggle, Options, Notice, useReducedMotion } from './Controls'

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
  const bars = Array.from({ length: 90 }, (_, i) => {
    const x = (reduced ? 0 : time) + i
    const height = Math.abs(Math.sin(x * 0.21) * Math.cos(x * 0.44) * Math.cos(x * 0.017))
    return sound === 'Peak' && x % 35 < 8 ? 98 : sound === 'Silence' ? 3 : 5 + height * 88
  })
  return (
    <>
      <div className="sample sound-card">
        <div className="lab-between">
          <div className="lab-row">
            <AudioLines size={22} />
            <b>Voice memo</b>
          </div>
          <span className="sound-time">
            {String(Math.floor(time / 600)).padStart(2, '0')}:
            {String(Math.floor(time / 10) % 60).padStart(2, '0')}.{time % 10}
          </span>
        </div>
        <div className="waveform" aria-hidden="true">
          {bars.map((amplitude, i) => (
            <span
              key={i}
              style={{
                height: amplitude + '%',
                '--position': (i / bars.length) * 100 + '%',
                background: amplitude > 95 ? '#ff776a' : undefined,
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
    <div className="sample calendar-card">
      <div className="lab-between">
        <div>
          <small>Support team · 12 weeks</small>
          <b>
            {activity.reduce((n, day) => n + (day.count || 0), 0).toLocaleString('en')} tickets
            closed
          </b>
        </div>
        <small>Jun – Aug 2026 · UTC</small>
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
          <div className="activity-months" aria-hidden="true">
            <span>Jun</span>
            <span>Jul</span>
            <span>Aug</span>
          </div>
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
                  onPointerEnter={(event) => {
                    if (
                      event.pointerType === 'mouse' &&
                      !event.currentTarget.parentNode.contains(document.activeElement)
                    )
                      choose(i)
                  }}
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
            <small className="heat-key">
              0{' '}
              {[0, 1, 2, 3, 4].map((level) => (
                <i key={level} style={{ '--level': level * 24 + '%' }} />
              ))}{' '}
              16 per day
            </small>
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
  const titles = ['Accuracy', 'Punctuation', 'Capitalisation']
  const visible = missing ? scores.slice(0, 2) : scores
  const weakest = visible.indexOf(Math.min(...visible))
  return (
    <div className="sample scores-card">
      <div className="lab-between">
        <div>
          <small>Lesson 12 · Practice report</small>
          <h3>Typing skills</h3>
        </div>
        <div className="lab-row">
          <TrendingUp size={20} />
          <b>56 words / min</b>
        </div>
      </div>
      <div className="score-grid">
        {titles.map((name, i) => {
          const hidden = i === 2 && missing
          return (
            <div className="score-column" key={name}>
              <span>{name}</span>
              <b>{hidden ? '—' : scores[i] + '%'}</b>
              <div className="score-bars" aria-hidden="true">
                {Array.from({ length: 25 }, (_, j) => (
                  <i key={j} style={{ opacity: !hidden && scores[i] > j * 4 ? 1 : 0.15 }} />
                ))}
              </div>
              <small>{hidden ? 'No score yet' : 'Adjust score'}</small>
              <input
                type="range"
                min="0"
                max="100"
                disabled={hidden}
                value={scores[i]}
                aria-label={name}
                onChange={(e) => setScores(scores.map((v, j) => (j === i ? +e.target.value : v)))}
              />
            </div>
          )
        })}
      </div>
      <div className="lab-between">
        <Notice>
          {visible.every((v) => v === visible[0])
            ? 'All measured skills are even'
            : 'Practise next · ' + titles[weakest]}
        </Notice>
        <Toggle checked={missing} set={setMissing}>
          Hide the last score
        </Toggle>
      </div>
    </div>
  )
}

export function Ring() {
  const [rows, setRows] = useState(750)
  const [unknown, setUnknown] = useState(false)
  const [running, setRunning] = useState(false)
  const gradient = useId()
  const done = rows === 1000
  useEffect(() => {
    if (!running || unknown || done) return
    const timer = setInterval(() => setRows((r) => Math.min(1000, r + 10)), 120)
    return () => clearInterval(timer)
  }, [running, unknown, done])
  function change(value) {
    setRows(value)
    setRunning(false)
  }
  function play() {
    if (done) setRows(0)
    setRunning(done || !running)
  }
  const message = unknown
    ? 'Waiting for a total'
    : done
      ? 'Ready to check'
      : running
        ? 'Reading rows'
        : rows
          ? 'Paused'
          : 'Ready'
  return (
    <div className="sample transfer">
      <div className="meter-plate">
        <div
          className="ring"
          role="progressbar"
          aria-label="Spreadsheet rows read"
          aria-valuemin={0}
          aria-valuemax={1000}
          aria-valuenow={unknown ? undefined : rows}
          aria-valuetext={unknown ? 'Unknown total' : rows + ' of 1,000 rows read'}
        >
          <svg viewBox="0 0 144 144" aria-hidden="true" className={unknown ? 'spinning' : ''}>
            <defs>
              <linearGradient id={gradient} gradientTransform="rotate(42 .5 .5)">
                <stop offset="0" stopColor="var(--ring-a)" />
                <stop offset="1" stopColor="var(--ring-b)" />
              </linearGradient>
            </defs>
            <circle
              cx="72"
              cy="72"
              r="69"
              stroke="var(--muted)"
              pathLength="100"
              strokeWidth="2"
              strokeDasharray=".23 .77"
              opacity=".54"
            />
            <circle cx="72" cy="72" r="58" stroke="var(--soft)" />
            <circle
              cx="72"
              cy="72"
              r="58"
              stroke={done && !unknown ? 'var(--success)' : 'url(#' + gradient + ')'}
              pathLength="1000"
              strokeDasharray={(unknown ? 210 : rows) + ' 1000'}
              strokeLinecap={rows || unknown ? 'round' : 'butt'}
            />
          </svg>
          <div className="meter-number">
            {unknown ? (
              <FileSpreadsheet size={36} />
            ) : (
              <b>
                {rows / 10}
                <span>%</span>
              </b>
            )}
            <small>{unknown ? 'Reading' : done ? 'Rows read' : 'Progress'}</small>
          </div>
        </div>
      </div>
      <div className="transfer-settings">
        <div className="lab-row">
          <span className="file-mark">
            <FileSpreadsheet size={23} />
          </span>
          <div>
            <b>Contacts.csv</b>
            <small>Import spreadsheet</small>
          </div>
        </div>
        <div className="transfer-count">
          <span>
            {unknown ? 'Counting rows…' : rows.toLocaleString('en-US') + ' of 1,000 rows read'}
          </span>
          <input
            type="range"
            aria-label="Rows read"
            value={rows}
            min={0}
            max={1000}
            step={10}
            disabled={unknown}
            onChange={(e) => change(+e.target.value)}
          />
        </div>
        <div className="lab-between">
          <button type="button" className="btn primary" disabled={unknown} onClick={play}>
            {done ? <RotateCcw size={15} /> : running ? <Pause size={15} /> : <Play size={15} />}
            {done ? 'Read again' : running ? 'Pause' : rows ? 'Resume' : 'Start'}
          </button>
          <small role="status">{message}</small>
        </div>
        <Toggle
          checked={unknown}
          set={(v) => {
            setUnknown(v)
            setRunning(false)
          }}
        >
          Total unknown
        </Toggle>
      </div>
    </div>
  )
}

function Sculpture({ index }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="-110 -110 220 220"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
    >
      {Array.from({ length: 31 }, (_, i) => {
        const t = i / 30
        if (index === 0)
          return (
            <ellipse
              key={i}
              rx="75"
              ry="36"
              transform={'rotate(' + i * 5.8 + ') translate(13 0)'}
            />
          )
        if (index === 1)
          return (
            <rect
              key={i}
              x="-55"
              y="-55"
              width="110"
              height="110"
              rx="19"
              transform={
                'translate(' + (t * 50 - 25) + ' ' + (18 - t * 36) + ') rotate(' + t * 90 + ')'
              }
            />
          )
        return (
          <ellipse
            key={i}
            rx={26 + 48 * Math.sin(t * Math.PI)}
            ry={16 + 10 * t}
            transform={'rotate(-27) translate(0 ' + (64 - 130 * t) + ')'}
          />
        )
      })}
    </svg>
  )
}

export function Glow() {
  const [active, setActive] = useState(0)
  const reduced = useReducedMotion()
  const templates = ['Design', 'Code', 'Data']
  return (
    <>
      <div className="glow-list">
        {templates.map((name, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={active === i}
            onClick={() => setActive(i)}
            onPointerMove={(e) => {
              if (reduced || e.pointerType === 'touch') return
              const bounds = e.currentTarget.getBoundingClientRect()
              e.currentTarget.style.setProperty('--x', e.clientX - bounds.left + 'px')
              e.currentTarget.style.setProperty('--y', e.clientY - bounds.top + 'px')
            }}
          >
            <span className="plate-number">
              0{i + 1} {active === i && <Check size={16} />}
            </span>
            <Sculpture index={i} />
            <b>{name}</b>
          </button>
        ))}
      </div>
      <p className="picked-template" role="status">
        Selected template · {templates[active]}
      </p>
    </>
  )
}
