import { useState, useEffect, useReducer } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Slider, Options, Toggle, Notice, Reset } from './Controls'
import { dailyTotals, orderSeat, percentile, cacheEvent, freshCache, retrieve } from './logic'

export function Tickets() {
  const [page, go] = useState(0)
  const [size, resize] = useState(3)
  const tickets = [
    'Repair an export',
    'Update address',
    'Renew membership',
    'Request a refund',
    'Reset preferences',
    'Sort saved items',
    'Fix an invoice',
  ]
  const start = page * size
  const current = tickets.slice(start, start + size)
  const cursor = start + size < tickets.length ? 'T' + (100 + start + size) : null
  return (
    <>
      <Slider
        label="Page size"
        value={size}
        set={(n) => {
          resize(n)
          go(0)
        }}
        min={2}
        max={5}
      />
      <div className="sample tickets">
        <code>
          GET /tickets?limit={size}
          {page > 0 ? '&after=T' + (100 + start) : ''}
        </code>
        {current.map((title, i) => (
          <div key={title} className="lab-row">
            <small>T{start + 101 + i}</small>
            {title}
          </div>
        ))}
        <code>nextCursor: {cursor ?? 'null'}</code>
        <div className="lab-between">
          <button disabled={!page} className="btn" onClick={() => go(page - 1)}>
            <ArrowLeft size={14} />
            Prev
          </button>
          <small role="status">
            {start + 1}–{start + current.length} of {tickets.length}
          </small>
          <button disabled={!cursor} className="btn" onClick={() => go(page + 1)}>
            Next
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </>
  )
}
export function Query() {
  const [mode, setMode] = useState('Raw join')
  const [refund, setRefund] = useState(false)
  const payments = refund ? [24, 16, -4] : [24, 16]
  const { joinedRows, raw, grouped } = dailyTotals([12, 18, 10], payments)
  const wrong = mode === 'Raw join'
  const [sales, paid] = wrong ? raw : grouped
  return (
    <>
      <Options
        label="Query design"
        values={['Raw join', 'Group before join']}
        selected={mode}
        choose={setMode}
      />
      <div className="sample">
        <div className="lab-between">
          <strong>Order #42</strong>
          <small>USD</small>
        </div>
        <div className="order-record">
          <span>Line items · $12 + $18 + $10</span>
          <span>Payments · $24 + $16 {refund ? '− $4' : ''}</span>
        </div>
        <div className="lab-metrics">
          <div>
            <small>Joined rows</small>
            <b>{wrong ? joinedRows : 1}</b>
          </div>
          <div>
            <small>Item total</small>
            <b>${sales}</b>
          </div>
          <div>
            <small>Net paid</small>
            <b>${paid}</b>
          </div>
        </div>
        <Notice bad={wrong}>
          {wrong
            ? 'Every line pairs with each payment. Both totals are inflated.'
            : 'One subtotal per order on each side preserves both amounts.'}
        </Notice>
      </div>
      <Toggle checked={refund} set={setRefund}>
        Include a $4 refund
      </Toggle>
    </>
  )
}
export function Reservation({ retry = false }) {
  const [op, setOp] = useState('request-A')
  const [seat, setSeat] = useState('B12')
  const [session, setSession] = useState('Matinee')
  const [bookings, save] = useState([])
  const [result, report] = useState('No reservations yet.')
  function reserve() {
    const choice = retry ? seat : session + ' · ' + seat
    const answer = orderSeat(bookings, retry ? op : 'try' + bookings.length, choice)
    save(answer.state)
    report(answer.message)
  }
  return (
    <>
      <div className="sample">
        <strong>Theatre reservations</strong>
        {retry ? (
          <Options
            label="Operation key"
            values={['request-A', 'request-B']}
            selected={op}
            choose={setOp}
          />
        ) : (
          <Options
            label="Performance"
            values={['Matinee', 'Evening']}
            selected={session}
            choose={setSession}
          />
        )}
        <Options
          label="Seat number"
          values={['B12', 'B13', 'B14']}
          selected={seat}
          choose={setSeat}
        />
        <div className="lab-actions">
          <button className="btn primary" onClick={reserve}>
            Book {seat}
          </button>
          <Reset
            reset={() => {
              save([])
              report('No reservations yet.')
            }}
          />
        </div>
        <Notice bad={result.startsWith('Conflict')}>{result}</Notice>
        <small>Stored reservations · {bookings.length}</small>
        {bookings.map((record) => (
          <p key={record.id}>
            {record.id} · {record.seat}
            {retry ? ' · ' + record.key : ''}
          </p>
        ))}
      </div>
      <small>
        {retry
          ? 'Repeat a key and seat to replay the original result.'
          : 'A seat can be booked only once per performance.'}
      </small>
    </>
  )
}
export function Retrieval() {
  const [model, setModel] = useState('M2')
  const [topic, setTopic] = useState('charging')
  const [open, show] = useState(false)
  const source = retrieve(model, topic)
  return (
    <>
      <Options
        label="Manual"
        values={['M1', 'M2']}
        selected={model}
        choose={(v) => {
          setModel(v)
          show(false)
        }}
      />
      <div className="sample">
        <label>
          Question
          <select
            value={topic}
            onChange={(e) => {
              setTopic(e.target.value)
              show(false)
            }}
          >
            <option value="charging">How do I charge it?</option>
            <option value="cleaning">How do I clean it?</option>
            <option value="repair">How do I repair the display?</option>
          </select>
        </label>
        <small>Retrieved passages · {source ? 1 : 0}</small>
        <Notice bad={!source}>
          {source
            ? source.answer
            : 'The selected manual has no matching instructions. Ask the manufacturer.'}
        </Notice>
        {source && (
          <>
            <button className="btn" aria-expanded={open} onClick={() => show(!open)}>
              View source · {model} p. {source.page}
            </button>
            {open && (
              <blockquote>
                {source.model} manual · {source.subject} · “{source.answer}”
              </blockquote>
            )}
          </>
        )}
      </div>
      <small>Fixture lookup with a quoted answer. No model or remote search runs here.</small>
    </>
  )
}
export function Debounce() {
  const [value, setValue] = useState('')
  const [edits, increment] = useState(0)
  const [queries, save] = useState([])
  const [delay, setDelay] = useState(250)
  useEffect(() => {
    if (!value.trim() || queries.at(-1) === value) return
    const t = setTimeout(() => save((old) => [...old, value]), delay)
    return () => clearTimeout(t)
  }, [value, delay, queries])
  return (
    <>
      <Slider label="Delay" value={delay} set={setDelay} max={1000} step={50} suffix=" ms" />
      <div className="sample">
        <label>
          Search the catalogue
          <input
            value={value}
            onChange={(e) => {
              setValue(e.target.value)
              increment((n) => n + 1)
            }}
            placeholder="Type camera quickly…"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && value.trim() && queries.at(-1) !== value)
                save((old) => [...old, value])
            }}
          />
        </label>
        <div className="lab-metrics">
          <div>
            <small>Edits</small>
            <b>{edits}</b>
          </div>
          <div>
            <small>Searches</small>
            <b>{queries.length}</b>
          </div>
        </div>
        <Notice>
          {value.trim()
            ? queries.at(-1) === value
              ? 'Latest search · ' + value
              : 'Waiting for a pause…'
            : 'Enter a term. Press Enter to skip the delay.'}
        </Notice>
        <Reset
          reset={() => {
            increment(0)
            setValue('')
            save([])
          }}
        />
      </div>
    </>
  )
}
export function UnitTest() {
  const [error, setError] = useState(false)
  return (
    <>
      <Toggle checked={error} set={setError}>
        Introduce an off-by-one error
      </Toggle>
      <div className="sample">
        <code>freeShipping = cents {error ? '>' : '>='} 5000</code>
        {[4999, 5000, 5001].map((n) => {
          const result = error ? n > 5000 : n >= 5000
          const pass = result === n >= 5000
          return (
            <div className="lab-between" key={n}>
              <b>${(n / 100).toFixed(2)}</b>
              <span>{result ? 'Free' : 'Paid'}</span>
              <b className={pass ? 'good' : 'bad'}>{pass ? 'Pass' : 'Fail'}</b>
            </div>
          )
        })}
        <Notice bad={error}>
          {error ? '2 / 3 pass. The exact threshold should qualify.' : '3 / 3 tests pass.'}
        </Notice>
      </div>
    </>
  )
}
export function Cache() {
  const [state, dispatch] = useReducer(cacheEvent, freshCache)
  return (
    <>
      <div className="sample">
        <div className="lab-between">
          <strong>Catalogue · #7</strong>
          <small>Time +{state.clock}s</small>
        </div>
        <div className="lab-metrics">
          <div>
            <small>Source</small>
            <b>v{state.source}</b>
          </div>
          <div>
            <small>Cache</small>
            <b>{!state.online ? 'Off' : state.cache ? 'v' + state.cache.value : '—'}</b>
          </div>
          <div>
            <small>DB reads</small>
            <b>{state.reads}</b>
          </div>
        </div>
        <Notice>{state.result}</Notice>
        <div className="lab-actions">
          <button className="btn primary" onClick={() => dispatch('read')}>
            Read product
          </button>
          <button className="btn" onClick={() => dispatch('edit')}>
            Edit product
          </button>
          <button className="btn" onClick={() => dispatch('advance')}>
            +30 sec
          </button>
        </div>
        <div className="lab-between">
          <Toggle checked={!state.online} set={() => dispatch('toggle')}>
            Cache outage
          </Toggle>
          <Reset reset={() => dispatch('reset')} />
        </div>
      </div>
      <small>
        Read twice to warm the cache and see a hit. Entries expire after 30 simulated seconds.
      </small>
    </>
  )
}
export function Limiter() {
  const [team, choose] = useState('Team A')
  const [usage, save] = useState({ 'Team A': 0, 'Team B': 0 })
  const [time, advance] = useState(0)
  const [result, report] = useState('Up to three jobs per team per minute.')
  const used = usage[team]
  return (
    <div className="sample">
      <Options
        label="Workspace"
        values={Object.keys(usage)}
        selected={team}
        choose={(v) => {
          choose(v)
          report(v + ' has a separate budget.')
        }}
      />
      <div className="lab-between">
        <b>{3 - used} exports left</b>
        <small>Minute {time + 1}</small>
      </div>
      <progress value={used} max={3} aria-label="Used exports" />
      <div className="lab-actions">
        <button
          className="btn primary"
          onClick={() => {
            if (used >= 3) {
              report('429 · Request refused. Retry next minute.')
              return
            }
            save({ ...usage, [team]: used + 1 })
            report('202 · Export ' + (used + 1) + ' accepted.')
          }}
        >
          Request export
        </button>
        <button
          className="btn"
          onClick={() => {
            advance(time + 1)
            save({ 'Team A': 0, 'Team B': 0 })
            report('New minute. Budgets reset.')
          }}
        >
          +1 min
        </button>
      </div>
      <Notice bad={result.startsWith('429')}>{result}</Notice>
    </div>
  )
}
export function Latency() {
  const [slow, change] = useState(4)
  const values = Array.from({ length: 100 }, (_, i) => (i < 100 - slow ? 100 + i : 820 + i))
  return (
    <>
      <Slider label="Slow requests out of 100" min={0} max={15} value={slow} set={change} />
      <div className="sample">
        <div className="latency-bars" aria-hidden="true">
          {values.map((v, i) => (
            <i key={i} className={i === 94 ? 'target' : ''} style={{ height: v / 10 + '%' }} />
          ))}
        </div>
        <div className="lab-metrics">
          <div>
            <small>Median</small>
            <b>{(values[49] + values[50]) / 2} ms</b>
          </div>
          <div>
            <small>p95</small>
            <b>{percentile(values, 0.95)} ms</b>
          </div>
        </div>
      </div>
      <Notice>
        The blue bar is the 95th of 100 sorted requests. Move from five to six slow requests to
        cross the boundary.
      </Notice>
    </>
  )
}
