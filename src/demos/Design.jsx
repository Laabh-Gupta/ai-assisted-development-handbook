import { useState, useEffect, useRef } from 'react'
import {
  Check,
  PackageOpen,
  CalendarDays,
  Send,
  ArrowUp,
  Sparkles,
  Undo2,
  Globe2,
  PenLine,
  FileText,
  ListChecks,
  Search,
  Clock,
  ArrowUpRight,
  Truck,
  MapPin,
} from 'lucide-react'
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
  const [place, setPlace] = useState('Japan')
  const results = places.filter((name) => name.toLowerCase().includes(query.trim().toLowerCase()))
  return (
    <>
      <Options
        label="Selector pattern"
        values={['Searchable list', 'Native select']}
        selected={pattern}
        choose={setPattern}
      />
      <section className="sample destination">
        <div className="travel-label">
          <div className="lab-between">
            <Globe2 size={27} /> <span>PARCEL / 084</span>
          </div>
          <div className="stamp-orbit" aria-hidden="true">
            <svg viewBox="-104 -104 208 208" fill="none" stroke="currentColor" strokeWidth="1.2">
              <circle r="97" />
              {Array.from({ length: 9 }, (_, i) => (
                <ellipse key={i} rx={11 * i} ry="97" />
              ))}
              {Array.from({ length: 9 }, (_, i) => {
                const offset = (i - 4) * 20,
                  width = Math.sqrt(97 ** 2 - offset ** 2)
                return (
                  <path
                    key={i}
                    d={
                      'M-' +
                      width +
                      ' ' +
                      offset +
                      ' Q0 ' +
                      (offset + 16) +
                      ' ' +
                      width +
                      ' ' +
                      offset
                    }
                  />
                )
              })}
              <ellipse rx="111" ry="30" transform="rotate(-46)" strokeWidth="3" />
              <circle cx="77" cy="-78" r="6" fill="currentColor" />
            </svg>
          </div>
          <div role="status">
            <span>Deliver to</span>
            <b>{place || 'Choose a country'}</b>
          </div>
        </div>
        <div className="destination-form">
          <strong>Delivery country</strong>
          {pattern === 'Searchable list' ? (
            <>
              <div className="country-search">
                <Search size={17} />
                <input
                  aria-label="Filter countries"
                  placeholder="Filter countries…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <div className="country-list">
                {results.map((p) => (
                  <button
                    className="line-action"
                    key={p}
                    aria-pressed={p === place}
                    onClick={() => setPlace(p)}
                  >
                    <span className="country-code" aria-hidden="true">
                      {
                        ['AR', 'BA', 'CA', 'CI', 'CZ', 'IN', 'ID', 'JP', 'NZ', 'ZA', 'GB', 'VN'][
                          places.indexOf(p)
                        ]
                      }
                    </span>
                    <span>{p}</span>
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
          <small>
            {pattern === 'Searchable list'
              ? results.length + ' of ' + places.length + ' destinations'
              : 'Choose a destination to see the shipping label.'}
          </small>
        </div>
      </section>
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
      <div className="sample order-demo">
        {order === 'History first' && history}
        <div className="lab-row">
          <PackageOpen size={30} />
          <div>
            <small>Standard delivery</small>
            <h3>{late ? 'Delayed until 15 June' : 'Arriving 12 June'}</h3>
          </div>
        </div>
        <div
          className={'parcel-progress' + (late ? ' delayed' : '')}
          aria-label={late ? 'Delivery delayed' : 'On the way'}
          role="group"
        >
          <span>
            <Check size={16} /> Ordered
          </span>
          <span>
            <Truck size={18} /> {late ? 'Delayed' : 'On the way'}
          </span>
          <span>
            <MapPin size={16} /> Delivery
          </span>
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
      <div className="sample booking">
        <div className="lab-between">
          <div className="lab-row">
            <CalendarDays size={19} />
            <strong>Studio schedule</strong>
          </div>
          <small>West Wing · London</small>
        </div>
        <div className="week-days" aria-label="Week of 8 June" role="group">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
            <div key={day} aria-current={i === 1 ? 'date' : undefined}>
              <span>{day}</span>
              <b>{i + 8}</b>
            </div>
          ))}
        </div>
        <div className="booking-body">
          <div>
            <small className="lab-row">
              <Clock size={14} />
              {total ? 'Up next · Studio 3' : 'Tuesday · 9 June'}
            </small>
            <h3>{total ? '10:30 · Portrait session' : 'No bookings today'}</h3>
            <p>{total ? '60 min · Editorial photography' : 'Your calendar is open.'}</p>
          </div>
          <div className="big-metric">
            <strong>{total}/8</strong>
            <small>Slots booked</small>
            <div className="slot-ledger" aria-hidden="true">
              {Array.from({ length: 8 }, (_, i) => (
                <i key={i} className={i < total ? 'booked' : ''} />
              ))}
            </div>
          </div>
        </div>
        <button className="btn" aria-expanded={detail} onClick={() => setDetail(!detail)}>
          {detail ? 'Hide details' : total ? 'View appointment' : 'View availability'}{' '}
          <ArrowUpRight size={16} />
        </button>
        {detail && (
          <Notice>
            {total
              ? '60 minutes · Studio 3 · Bring a portrait lens.'
              : 'From 09:00 to 17:00 · Eight one-hour slots.'}
          </Notice>
        )}
      </div>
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
          <div className="rental-specs">Manual focus · 50 mm lens</div>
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
        <div className="usage-history">
          {[
            ['Previous', missing ? null : before],
            ['Current', now],
          ].map(([caption, n]) => (
            <div key={caption}>
              <span>{caption}</span>
              <div>
                <i
                  style={{ width: ((n || 0) / Math.max(now, missing ? 0 : before, 1)) * 100 + '%' }}
                />
              </div>
              <b>{n === null ? '—' : n + ' GB'}</b>
            </div>
          ))}
        </div>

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
  const [failure, simulate] = useState(false)
  const [status, report] = useState('')
  const [last, setLast] = useState('')
  const ref = useRef(null)
  useEffect(() => {
    const field = ref.current
    const resize = () => {
      field.style.height = 'auto'
      field.style.height = Math.min(175, field.scrollHeight + 3) + 'px'
    }
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(field.parentElement)
    return () => observer.disconnect()
  }, [draft])
  function send(event) {
    event.preventDefault()
    if (!draft.trim()) return
    if (failure) {
      report('Send failed. Your draft is safe. Turn off the simulated failure and retry.')
      return
    }
    setLast(draft)
    setDraft('')
    report('Sent in this example. The message stayed on this page.')
    ref.current.focus()
  }
  function fill(text) {
    setDraft(text)
    report('')
    ref.current.focus()
  }
  return (
    <div className="composer-demo">
      <div className="composer-title">
        <Sparkles size={27} aria-hidden="true" />
        <h3>What are we working on?</h3>
      </div>
      {last && (
        <div className="last-sent">
          <p>{last}</p>
          <button type="button" disabled={!!draft} onClick={() => fill(last)}>
            <Undo2 size={14} /> Reuse
          </button>
        </div>
      )}
      <form className="ask-form" onSubmit={send}>
        <textarea
          rows="2"
          aria-label="Support message"
          ref={ref}
          placeholder="Type a message or pick an idea below…"
          value={draft}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing)
              send(event)
          }}
          onChange={(e) => {
            setDraft(e.target.value)
            report('')
          }}
        />
        <div className="lab-between">
          <small>{draft ? draft.length + ' characters' : 'Shift + Enter for a new line'}</small>
          <button className="btn primary" disabled={!draft.trim()} type="submit">
            Send <ArrowUp size={17} />
          </button>
        </div>
      </form>
      {status && <Notice bad={status.includes('failed')}>{status}</Notice>}
      {!draft && !last && (
        <div className="suggestions">
          {[
            [
              PenLine,
              'Rewrite',
              'Make this clearer for a customer.\nWe are investigating a delay with your delivery.',
            ],
            [
              FileText,
              'Summarise',
              'Summarise our product notes.\nFaster search, saved filters and a new mobile layout.',
            ],
            [ListChecks, 'Plan a launch', 'Create a short checklist for releasing a new website.'],
          ].map(([Icon, name, text]) => (
            <button key={name} type="button" onClick={() => fill(text)}>
              <Icon size={15} /> {name}
            </button>
          ))}
        </div>
      )}
      <Toggle checked={failure} set={simulate}>
        Simulate send failure
      </Toggle>
    </div>
  )
}
