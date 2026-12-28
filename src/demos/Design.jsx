import { useState, useEffect, useRef } from 'react'
import { Check, PackageOpen, CalendarDays, Send } from 'lucide-react'
import { Options, Toggle, Notice, Camera } from './Controls'

const places = [
  'Argentina',
  'Bosnia and Herzegovina',
  'Canada',
  'Côte d’Ivoire',
  'Czechia',
  'India',
  'Indonesia',
  'Japan',
  'New Zealand',
  'South Africa',
  'United Kingdom of Great Britain and Northern Ireland',
  'Vietnam',
]
export function Selectors() {
  const [pattern, setPattern] = useState('Searchable list')
  const [query, setQuery] = useState('')
  const [place, setPlace] = useState('')
  const [compact, setCompact] = useState(false)
  const results = places.filter((name) => name.toLowerCase().includes(query.trim().toLowerCase()))
  return (
    <>
      <Options
        label="Selector pattern"
        values={['Searchable list', 'Native select']}
        selected={pattern}
        choose={setPattern}
      />
      <section className={'sample ' + (compact ? 'sample-narrow' : '')}>
        <strong>Delivery country</strong>
        {pattern === 'Searchable list' ? (
          <>
            <input
              aria-label="Filter countries"
              placeholder="Filter countries…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <div className="country-list">
              {results.map((p) => (
                <button
                  className="line-action"
                  key={p}
                  aria-pressed={p === place}
                  onClick={() => setPlace(p)}
                >
                  {p}
                  {p === place && <Check size={15} />}
                </button>
              ))}
              {results.length === 0 && (
                <button className="line-action" onClick={() => setQuery('')}>
                  No matches. Clear search
                </button>
              )}
            </div>
          </>
        ) : (
          <select
            aria-label="Delivery country"
            value={place}
            onChange={(e) => setPlace(e.target.value)}
          >
            <option value="">Choose a country</option>
            {places.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        )}
        <Notice>
          {place ? 'Deliver to ' + place : 'Choose one country from the sample list.'}
        </Notice>
      </section>
      <Toggle checked={compact} set={setCompact}>
        Preview a narrow form
      </Toggle>
    </>
  )
}
export function Layout() {
  const [order, setOrder] = useState('Arrival first')
  const [late, setLate] = useState(false)
  const [details, show] = useState(false)
  const history = (
    <div className="order-record">
      <strong>Order #8043</strong>
      <small>Field notebook × 2 · Graph pencil × 1</small>
      <small>Paid 8 June · $32.00</small>
    </div>
  )
  return (
    <>
      <Options
        label="Content order"
        values={['History first', 'Arrival first']}
        selected={order}
        choose={setOrder}
      />
      <div className="sample">
        {order === 'History first' && history}
        <div className="lab-row">
          <PackageOpen size={30} />
          <div>
            <small>Standard delivery</small>
            <h3>{late ? 'Delayed until 15 June' : 'Arriving 12 June'}</h3>
          </div>
        </div>
        <button className="btn primary" onClick={() => show(!details)} aria-expanded={details}>
          {details ? 'Hide details' : late ? 'View delivery options' : 'Track order'}
        </button>
        {details && (
          <Notice>
            {late
              ? 'Keep the new date or collect at the Elm Street depot.'
              : '10 June · Parcel departed the sorting centre.'}
          </Notice>
        )}
        {order === 'Arrival first' && history}
      </div>
      <Toggle
        checked={late}
        set={(value) => {
          setLate(value)
          show(false)
        }}
      >
        Simulate a delay
      </Toggle>
    </>
  )
}
export function Booking() {
  const [mode, setMode] = useState('Next booking')
  const [compact, setCompact] = useState(false)
  const [detail, setDetail] = useState(false)
  const total = mode === 'Empty' ? 0 : mode === 'Full day' ? 8 : 3
  return (
    <>
      <Options
        label="Booking scenario"
        values={['Next booking', 'Empty', 'Full day']}
        selected={mode}
        choose={(m) => {
          setMode(m)
          setDetail(false)
        }}
      />
      <div className={'sample booking ' + (compact ? 'sample-narrow' : '')}>
        <div className="lab-between">
          <strong>Studio schedule</strong>
          <CalendarDays size={20} />
        </div>
        <div className="booking-body">
          <div>
            <small>Tuesday · 9 June</small>
            <h3>{total ? '10:30 · Portrait session' : 'No bookings today'}</h3>
            <p>{total ? 'The West Wing Photography Studio, London' : 'Your calendar is open.'}</p>
          </div>
          <div className="big-metric">
            <strong>{total}/8</strong>
            <small>Slots booked</small>
          </div>
        </div>
        <button className="btn" aria-expanded={detail} onClick={() => setDetail(!detail)}>
          {detail ? 'Hide details' : total ? 'View appointment' : 'View availability'}
        </button>
        {detail && (
          <Notice>
            {total
              ? '60 minutes · Studio 3 · Bring a portrait lens.'
              : 'From 09:00 to 17:00 · Eight one-hour slots.'}
          </Notice>
        )}
      </div>
      <Toggle checked={compact} set={setCompact}>
        Preview phone width
      </Toggle>
    </>
  )
}
export function Moodboard() {
  const [picks, setPicks] = useState(['Serif type', 'Library stamp'])
  return (
    <>
      <div className="mood-options">
        {['Serif type', 'Library stamp', 'Ruled paper'].map((name, i) => (
          <button
            key={name}
            aria-pressed={picks.includes(name)}
            onClick={() =>
              setPicks(picks.includes(name) ? picks.filter((p) => p !== name) : [...picks, name])
            }
          >
            <span aria-hidden="true">{[<b>Aa</b>, <em>Vol. 01</em>, <i />][i]}</span>
            {name}
          </button>
        ))}
      </div>
      <div className={'sample mood ' + (picks.includes('Ruled paper') ? 'ruled' : '')}>
        <small>West Street Books</small>
        <strong
          style={{ fontFamily: picks.includes('Serif type') ? 'var(--serif)' : 'var(--sans)' }}
        >
          A Map of Small Places
        </strong>
        <p>Travel essays · Softcover</p>
        <div className="lab-between">
          <b>$18.00</b>
          {picks.includes('Library stamp') && <em>First edition</em>}
        </div>
      </div>
      <Notice>Select a reference above to apply its design choice to the book listing.</Notice>
    </>
  )
}
export function BrandDemo() {
  const [style, setStyle] = useState('Editorial')
  const [held, toggle] = useState(false)
  return (
    <>
      <Options
        label="Rental brand"
        values={['Editorial', 'Technical']}
        selected={style}
        choose={setStyle}
      />
      <div className={'sample rental ' + (style === 'Technical' ? 'technical' : '')}>
        <Camera />
        <div>
          <small>Archive Rentals</small>
          <h3>35mm camera</h3>
          <p>$24 per day · $100 deposit</p>
          <button className="btn primary" aria-pressed={held} onClick={() => toggle(!held)}>
            {held ? 'Release reservation' : 'Reserve camera'}
          </button>
        </div>
      </div>
      <Notice>
        {held
          ? 'Sample reservation held for one day.'
          : 'Compare how quickly you can find the rate and deposit.'}
      </Notice>
    </>
  )
}
export function Chat({ translation = false }) {
  const [draft, setDraft] = useState('')
  const [question, setQuestion] = useState('Where is the export button?')
  const [answer, setAnswer] = useState('')
  const [state, change] = useState('Ready')
  const text = translation
    ? 'The morning train leaves at nine. Please meet me at the station near the old bridge.'
    : 'Open your project, choose Reports, then choose Export in the top right. Select CSV to download the visible rows.'
  const running = state === 'Streaming'
  useEffect(() => {
    if (!running) return
    let index = 0
    const timer = setInterval(() => {
      index++
      setAnswer(text.slice(0, index))
      if (index >= text.length) change('Complete')
    }, 45)
    return () => clearInterval(timer)
  }, [running, text])
  function start() {
    setAnswer('')
    change('Streaming')
  }
  return (
    <div className="sample chat">
      <small>
        {translation ? 'French → English · sample stream' : 'Project support · scripted reply'}
      </small>
      <p className="bubble">
        {translation
          ? 'Le train du matin part à neuf heures. Retrouve-moi à la gare près du vieux pont.'
          : question}
      </p>
      <p className="answer">{answer || 'Start the stream to see the response appear.'}</p>
      <div className="lab-between">
        <span className="status" role="status">
          {state}
        </span>
        <button
          className="btn"
          onClick={() => (running ? change('Stopped · incomplete') : start())}
        >
          {running ? 'Stop' : state === 'Ready' ? 'Start stream' : 'Replay'}
        </button>
      </div>
      {!translation && (
        <form
          className="lab-row"
          onSubmit={(e) => {
            e.preventDefault()
            if (draft.trim() && !running) {
              setQuestion(draft)
              setDraft('')
              start()
            }
          }}
        >
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            aria-label="Follow-up"
            placeholder="Type a follow-up about exports…"
          />
          <button
            className="btn primary"
            disabled={running || !draft.trim()}
            aria-label="Send follow-up"
          >
            <Send size={16} />
          </button>
        </form>
      )}
    </div>
  )
}
export function ChangeSummary() {
  const [now, setNow] = useState(81),
    [before, setBefore] = useState(72)
  const [missing, setMissing] = useState(false)
  const delta = now - before
  return (
    <>
      <div className="sample usage">
        <small>Storage this month</small>
        <strong>{now} GB</strong>
        <p role="status">
          {missing
            ? 'No previous reading'
            : !delta
              ? 'No change'
              : (delta > 0 ? 'Up ' : 'Down ') +
                Math.abs(delta) +
                ' GB' +
                (before ? ' (' + ((100 * Math.abs(delta)) / before).toFixed(1) + '%)' : '') +
                ' since last month'}
        </p>
      </div>
      <label>
        Current GB
        <input
          type="number"
          min="0"
          max="9999"
          value={now}
          onChange={(e) => setNow(Math.min(9999, Math.max(0, +e.target.value)))}
        />
      </label>
      <label>
        Previous GB
        <input
          type="number"
          min="0"
          max="9999"
          disabled={missing}
          value={before}
          onChange={(e) => setBefore(Math.min(9999, Math.max(0, +e.target.value)))}
        />
      </label>
      <Toggle checked={missing} set={setMissing}>
        No previous reading
      </Toggle>
    </>
  )
}
export function Composer() {
  const [draft, setDraft] = useState('')
  const [failure, simulate] = useState(true)
  const [status, report] = useState('')
  const ref = useRef(null)
  useEffect(() => {
    ref.current.style.height = 'auto'
    ref.current.style.height = Math.min(175, ref.current.scrollHeight + 3) + 'px'
  }, [draft])
  return (
    <>
      <form
        className="sample"
        onSubmit={(e) => {
          e.preventDefault()
          if (!draft.trim()) return
          if (failure) {
            report('Send failed. Draft retained. Turn off the simulated failure and retry.')
            return
          }
          setDraft('')
          report('Sample message sent. No data left this browser.')
        }}
      >
        <strong>Support request</strong>
        <textarea
          rows="2"
          aria-label="Support message"
          placeholder="Paste a sample report or type a few lines…"
          ref={ref}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
        />
        <div className="lab-between">
          <small>{draft.length} characters</small>
          <button className="btn primary" disabled={!draft.trim()}>
            <Send size={16} />
            Send
          </button>
        </div>
        {status && <Notice bad={status.includes('failed')}>{status}</Notice>}
      </form>
      <Toggle checked={failure} set={simulate}>
        Simulate send failure
      </Toggle>
    </>
  )
}
