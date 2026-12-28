import { useEffect, useRef, useState } from 'react'
import { Bookmark, Folder, SearchX, Shield, WifiOff } from 'lucide-react'
import { Notice, Toggle, Options } from './Controls'

export function Loading() {
  const [phase, change] = useState('idle')
  const [data, setData] = useState([])
  const [error, fail] = useState(false)
  const [version, increment] = useState(0)
  const pending = phase === 'loading'
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  function load() {
    change('loading')
    timer.current = setTimeout(() => {
      if (error) {
        change('failed')
        fail(false)
        return
      }
      setData(['Project Atlas', 'Pattern library', 'Product manual'])
      increment((v) => v + 1)
      change('success')
    }, 1500)
  }
  const status = {
    idle: 'Ready to load projects.',
    loading: data.length ? 'Updating projects…' : 'Loading projects…',
    success: 'Projects loaded · revision ' + version,
    failed: 'Couldn’t load projects. Please retry.',
  }
  return (
    <>
      <div className="sample">
        <Notice bad={phase === 'failed'}>{status[phase]}</Notice>
        {data.length ? (
          data.map((p) => (
            <div className="lab-row project-row" key={p}>
              <Folder size={16} />
              {p}
            </div>
          ))
        ) : (
          <div aria-hidden="true" className={pending ? 'pending' : ''}>
            {[0, 1, 2].map((n) => (
              <div className="project-row" key={n}>
                <i />
              </div>
            ))}
          </div>
        )}
        <button className="btn primary" onClick={load} disabled={pending}>
          {phase === 'failed' ? 'Retry' : data.length ? 'Refresh' : 'Load projects'}
        </button>
      </div>
      <Toggle checked={error} disabled={pending} set={fail}>
        Fail the next request
      </Toggle>
    </>
  )
}
export function Optimistic() {
  const [confirmed, commit] = useState(false)
  const [optimistic, show] = useState(false)
  const [status, report] = useState('Select the bookmark to save.')
  const [simulate, setSimulate] = useState(false)
  const pending = useRef()
  useEffect(() => () => clearTimeout(pending.current), [])
  function update(intent, fail) {
    clearTimeout(pending.current)
    show(intent)
    report('Saving…')
    pending.current = setTimeout(() => {
      if (fail) {
        show(confirmed)
        setSimulate(false)
        report('Save failed. Previous value restored.')
        return
      }
      commit(intent)
      report(intent ? 'Bookmark saved.' : 'Bookmark removed.')
    }, 1100)
  }
  return (
    <>
      <div className="sample">
        <div className="lab-between">
          <b>Designing a reading list</b>
          <button
            className="btn"
            aria-pressed={optimistic}
            onClick={() => update(!optimistic, simulate)}
          >
            <Bookmark size={16} fill={optimistic ? 'currentColor' : 'none'} />
            {optimistic ? 'Saved' : 'Save'}
          </button>
        </div>
        <small>Confirmed value · {confirmed ? 'saved' : 'unsaved'}</small>
        <Notice bad={status.includes('failed')}>{status}</Notice>
        {status.includes('failed') && (
          <button className="btn" onClick={() => update(!confirmed, simulate)}>
            Retry
          </button>
        )}
      </div>
      <Toggle checked={simulate} set={setSimulate}>
        Fail the next save
      </Toggle>
    </>
  )
}
const emptyStates = [
  [
    'First visit',
    'No projects yet',
    'Create your first project to begin.',
    'Create sample project',
    Folder,
  ],
  [
    'Filtered',
    'No matches for “violet”',
    'Check the spelling or remove the filter.',
    'Clear filter',
    SearchX,
  ],
  [
    'Restricted',
    'This project is private',
    'Only members can read this project.',
    'Return to your projects',
    Shield,
  ],
  [
    'Failed',
    'Couldn’t load projects',
    'Your filter is saved. Check your connection.',
    'Retry',
    WifiOff,
  ],
]
export function Empty() {
  const [option, select] = useState('First visit')
  const [recovered, success] = useState(false)
  const [, heading, detail, action, Icon] = emptyStates.find(([name]) => name === option)
  return (
    <>
      <Options
        label="State"
        values={emptyStates.map((s) => s[0])}
        selected={option}
        choose={(name) => {
          select(name)
          success(false)
        }}
      />
      <div className="sample centred">
        {recovered ? (
          <>
            <Folder size={30} />
            <h3>{option === 'First visit' ? 'Sample project' : 'My projects'}</h3>
            <p>
              {option === 'First visit'
                ? 'Created a project in this demo.'
                : 'The Atlas handbook · Available'}
            </p>
            <button className="btn" onClick={() => success(false)}>
              Show original state
            </button>
          </>
        ) : (
          <>
            <Icon size={30} />
            <h3>{heading}</h3>
            <p>{detail}</p>
            <button className="btn primary" onClick={() => success(true)}>
              {action}
            </button>
          </>
        )}
      </div>
    </>
  )
}
