import { useState, useEffect, useReducer, useRef } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Slider, Options, Toggle, Notice, Reset } from './Controls'
import {
  requestTicketPage,
  events,
  feedPage,
  dailyTotals,
  orderSeat,
  percentile,
  cacheEvent,
  freshCache,
  retrieve,
} from './logic'

export function Tickets() {
  const [size, resize] = useState(3)
  const [history, setHistory] = useState([''])
  const [item, select] = useState(null)
  const cursor = history.at(-1)
  const response = requestTicketPage(size, cursor)
  const route = item
    ? '/tickets/' + item.id
    : '/tickets?limit=' + size + (cursor ? '&after=' + cursor : '')
  const reset = () => {
    setHistory([''])
    select(null)
  }
  return (
    <>
      <Slider
        label="Page size"
        min={2}
        max={5}
        value={size}
        set={(n) => {
          resize(n)
          reset()
        }}
      />
      <div className="sample tickets">
        <div className="lab-between">
          <b>Support desk</b>
          <span className={response.error ? 'bad' : 'good'} role="status">
            {response.error ? '400 Bad Request' : '200 OK'}
          </span>
        </div>
        <code>GET {route}</code>
        {response.error ? (
          <>
            <p>{response.error}</p>
            <button className="btn" onClick={reset}>
              First page
            </button>
          </>
        ) : item ? (
          <>
            <strong>{item.title}</strong>
            <div className="mini-ledger">
              <span>Ticket</span>
              <code>{item.id}</code>
              <span>Created</span>
              <code>{item.at}</code>
              <span>State</span>
              <code>{item.status}</code>
            </div>
            <button className="btn" onClick={() => select(null)}>
              Back to tickets
            </button>
          </>
        ) : (
          <>
            {response.items.map((row) => (
              <button className="line-action ticket-row" key={row.id} onClick={() => select(row)}>
                <small>
                  {row.id} · {row.at}
                </small>
                <b>{row.title}</b>
                <ArrowRight size={15} />
              </button>
            ))}
            <div className="lab-between">
              <button
                className="btn"
                disabled={history.length === 1}
                onClick={() => setHistory((old) => old.slice(0, -1))}
              >
                <ArrowLeft size={14} />
                Prev
              </button>
              <small>Page {history.length}</small>
              <button
                className="btn"
                disabled={!response.nextCursor}
                onClick={() => setHistory((old) => old.concat(response.nextCursor))}
              >
                Next
                <ArrowRight size={14} />
              </button>
            </div>
            <div className="lab-between">
              <code>nextCursor: {response.nextCursor ?? 'null'}</code>
              <button className="btn" onClick={() => setHistory(['bad-token'])}>
                Send invalid cursor
              </button>
            </div>
            <small>
              Select any ticket for its own URL. The next request sends the cursor back unchanged.
            </small>
          </>
        )}
      </div>
    </>
  )
}
export function Feed() {
  const [filter, choose] = useState('All'),
    [extra, insert] = useState(false)
  const [pages, setPages] = useState(() => [feedPage(events, 'All')])
  const records = extra
    ? [{ id: 88, kind: 'Edit', title: 'Sol added a new photo', at: '09:43' }, ...events]
    : events
  const next = pages.at(-1).cursor
  const refresh = (kind = filter) => {
    choose(kind)
    setPages([feedPage(records, kind)])
  }
  const rows = pages.flatMap((p) => p.rows)
  const waiting = extra && filter !== 'Note' && !rows.some((r) => r.id === 88)
  return (
    <div className="sample">
      <div className="lab-between">
        <b>Shared notebook · Activity</b>
        <small>2 entries per page</small>
      </div>
      <Options
        label="Activity filter"
        values={['All', 'Edit', 'Note']}
        selected={filter}
        choose={refresh}
      />
      <div className="lab-actions">
        <button disabled={extra} className="btn" onClick={() => insert(true)}>
          Insert new edit
        </button>
        <button className="btn" onClick={() => refresh()}>
          Refresh feed
        </button>
      </div>
      <div className="feed-list" aria-label="Loaded activity" role="list">
        {rows.map((item, i) => (
          <div key={item.id} role="listitem" className="feed-entry">
            <small>
              {item.at} · #{item.id} · {item.kind} · Page {1 + Math.floor(i / 2)}
            </small>
            <b>{item.title}</b>
          </div>
        ))}
      </div>
      <button
        className="btn primary"
        disabled={!next}
        onClick={() => setPages((old) => [...old, feedPage(records, filter, next)])}
      >
        {next ? 'Load next two' : 'End of feed'}
      </button>
      <code>Cursor · {next ? next.at + ' / ' + next.id + ' / ' + next.filter : 'none'}</code>
      <Notice>
        {waiting
          ? 'A newer edit is waiting. Keep paging, then refresh to see it.'
          : rows.length + ' unique entries. IDs break ties when two times match.'}
      </Notice>
    </div>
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
export function SeatMap() {
  const [session, setSession] = useState('Matinee'),
    [seat, setSeat] = useState('B12')
  const [booked, update] = useState([]),
    [result, reply] = useState('Pick a seat and let two buyers race for it.')
  const seats = ['A11', 'A12', 'A13', 'A14', 'B11', 'B12', 'B13', 'B14', 'C11', 'C12', 'C13', 'C14']
  const status = (x) => booked.some((b) => b.seat === session + ' · ' + x)
  function compete() {
    const key = session + ' · ' + seat
    const left = orderSeat(booked, 'A' + booked.length, key)
    const right = orderSeat(left.state, 'B' + booked.length, key)
    update(right.state)
    reply(
      'Buyer A · ' +
        (left.state.length > booked.length ? 'reserved' : 'conflict') +
        '   /   Buyer B · ' +
        (right.state.length > left.state.length ? 'reserved' : 'conflict'),
    )
  }
  const reset = () => reply('Pick a seat and let two buyers race for it.')
  return (
    <div className="sample">
      <div className="lab-between">
        <b>River Theatre</b>
        <small>
          {seats.filter(status).length} of {seats.length} booked
        </small>
      </div>
      <Options
        label="Performance"
        values={['Matinee', 'Evening']}
        selected={session}
        choose={(s) => {
          setSession(s)
          reset()
        }}
      />
      <div className="stage-line">Stage</div>
      <div className="seat-map" role="group" aria-label="Seat number">
        {seats.map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={seat === s}
            onClick={() => {
              setSeat(s)
              reset()
            }}
            aria-label={s + (status(s) ? ' booked' : ' available')}
            className={status(s) ? 'occupied' : ''}
          >
            {s}
            {status(s) ? ' ✓' : ''}
          </button>
        ))}
      </div>
      <div className="lab-actions">
        <button className="btn primary" onClick={compete}>
          Race for {seat}
        </button>
        <Reset
          reset={() => {
            update([])
            reset()
          }}
        />
      </div>
      <Notice>{result}</Notice>
      <code>UNIQUE (performance_id, seat)</code>
      <small>
        The model resolves A first. A real race can have either winner. Change performances to try
        the same seat again.
      </small>
    </div>
  )
}
export function Reservation() {
  const [operation, setOp] = useState('request-A')
  const [seat, setSeat] = useState('B12'),
    [records, save] = useState([])
  const [status, reply] = useState('Send a booking. Try the same key after losing its reply.')
  const [lose, drop] = useState(true),
    [attempts, count] = useState(0)
  function submit() {
    const response = orderSeat(records, operation, seat)
    save(response.state)
    count((n) => n + 1)
    reply(lose ? 'Reply lost on the way back. Retry with the same key and seat.' : response.message)
    drop(false)
  }
  return (
    <div className="sample">
      <div className="lab-between">
        <b>Booking API · Retry desk</b>
        <code>POST /bookings</code>
      </div>
      <Options
        label="Operation key"
        values={['request-A', 'request-B']}
        selected={operation}
        choose={setOp}
      />
      <Options
        label="Seat number"
        values={['B12', 'B13', 'B14']}
        selected={seat}
        choose={setSeat}
      />
      <Toggle checked={lose} set={drop}>
        Lose the next reply after processing
      </Toggle>
      <div className="lab-actions">
        <button className="btn primary" onClick={submit}>
          Send booking
        </button>
        <Reset
          reset={() => {
            count(0)
            save([])
            drop(true)
            setSeat('B12')
            setOp('request-A')
            reply('Ready for the first request.')
          }}
        />
      </div>
      <Notice bad={status.startsWith('Conflict')}>{status}</Notice>
      <div className="lab-metrics">
        <div>
          <small>Requests</small>
          <b>{attempts}</b>
        </div>
        <div>
          <small>Stored bookings</small>
          <b>{records.length}</b>
        </div>
      </div>
      {records.map((row) => (
        <code key={row.id}>
          {row.key} → {row.id} · {row.seat}
        </code>
      ))}
      <small>
        Keep the key and change the seat to check how a conflicting request is rejected.
      </small>
    </div>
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
// Complete queued requests by hand to reproduce a race without relying on network timing.
export function SearchRace() {
  const [value, edit] = useState('mountain'),
    [active, newest] = useState(2)
  const [pending, queue] = useState([
    { id: 1, query: 'sea' },
    { id: 2, query: 'mountain' },
  ])
  const [guard, protect] = useState(true),
    [answer, show] = useState(null)
  const [status, report] = useState('Return #2, then #1 to see how a late reply is handled.')
  const titles = [
    'Sea and sand',
    'Seaside sketches',
    'The mountain path',
    'Mountain flowers',
    'Rain in the forest',
  ]
  const sequence = useRef(2)
  function finish(job) {
    queue((items) => items.filter((x) => x.id !== job.id))
    if (guard && job.id !== active) {
      report('Ignored old reply #' + job.id + '. The active search did not change.')
      return
    }
    show(job)
    report(
      job.id === active
        ? 'Reply #' + job.id + ' matches the search.'
        : 'Old reply #' + job.id + ' overwrote the current search.',
    )
  }
  function restart(safe) {
    protect(safe)
    edit('mountain')
    newest(2)
    sequence.current = 2
    show(null)
    queue([
      { id: 1, query: 'sea' },
      { id: 2, query: 'mountain' },
    ])
    report('Return #2, then #1 to see how a late reply is handled.')
  }
  const results = answer
    ? titles.filter((t) => t.toLowerCase().includes(answer.query.toLowerCase()))
    : []
  return (
    <div className="sample">
      <div className="lab-between">
        <b>Book search · Reply order</b>
        <small>{pending.length} pending</small>
      </div>
      <Toggle checked={guard} set={restart}>
        Ignore stale replies
      </Toggle>
      <form
        className="lab-actions"
        onSubmit={(e) => {
          e.preventDefault()
          const query = value.trim()
          if (!query || pending.length >= 5) return
          const id = ++sequence.current
          newest(id)
          show(null)
          queue((items) => [...items, { id, query }])
          report('Queued #' + id + '. Choose when it arrives below.')
        }}
      >
        <label>
          Search the shelves
          <input
            value={value}
            maxLength={32}
            onChange={(e) => {
              edit(e.target.value)
              newest(null)
              show(null)
              report(
                e.target.value.trim()
                  ? 'Submit to queue this query.'
                  : 'Cleared. A previous reply should not repopulate the list.',
              )
            }}
          />
        </label>
        <button className="btn" disabled={!value.trim() || pending.length >= 5}>
          Queue search
        </button>
        <button type="button" className="btn" onClick={() => restart(guard)}>
          Reset pair
        </button>
      </form>
      <div className="lab-actions">
        {pending.map((job) => (
          <button key={job.id} className="btn primary" onClick={() => finish(job)}>
            Return #{job.id} · {job.query}
          </button>
        ))}
      </div>
      <Notice bad={!!answer && answer.id !== active}>{status}</Notice>
      {answer && (
        <div className="sample-results">
          <small>Results for {answer.query}</small>
          {results.length ? (
            results.map((title) => <b key={title}>{title}</b>)
          ) : (
            <span>No books found</span>
          )}
        </div>
      )}
    </div>
  )
}
export function Debounce() {
  const [value, setValue] = useState(''),
    [edits, increment] = useState(0)
  const [queries, save] = useState([]),
    [delay, setDelay] = useState(250)
  const [batch, change] = useState(false)
  const timer = useRef(null),
    last = useRef('')
  function cancel() {
    clearTimeout(timer.current)
  }
  useEffect(
    () => () => {
      clearTimeout(timer.current)
    },
    [],
  )
  function submit(input) {
    cancel()
    const term = input.trim()
    if (!term || last.current === term) return
    last.current = term
    save((old) => [...old, term])
  }
  function input(text) {
    cancel()
    setValue(text)
    increment((n) => n + 1)
    if (!text.trim()) {
      last.current = ''
      return
    }
    if (delay === 0) submit(text)
    else timer.current = setTimeout(() => submit(text), delay)
  }
  function reset() {
    cancel()
    last.current = ''
    increment(0)
    setValue('')
    save([])
    change(false)
  }
  function burst() {
    // One event every 60 ms. Show a deterministic timeline for the preset.
    reset()
    const text = 'camera'
    change(true)
    setValue(text)
    increment(text.length)
    const requests = delay < 60 ? Array.from(text, (_, index) => text.slice(0, index + 1)) : [text]
    last.current = text
    save(requests)
  }
  return (
    <>
      <Slider
        label="Delay"
        value={delay}
        set={(n) => {
          setDelay(n)
          reset()
        }}
        max={1000}
        step={50}
        suffix=" ms"
      />
      <div className="sample">
        <label>
          Search the catalogue
          <input
            value={value}
            maxLength={48}
            onChange={(e) => {
              change(false)
              input(e.target.value)
            }}
            placeholder="Type camera quickly…"
            onKeyDown={(e) => {
              if (e.key === 'Enter') submit(value)
            }}
          />
        </label>
        <div className="lab-actions">
          <button className="btn primary" onClick={burst}>
            Try six quick edits
          </button>
          <Reset reset={reset} />
        </div>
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
        {batch && (
          <small>
            Simulated keystrokes, 60 ms apart. Change the delay and run the same six edits again.
          </small>
        )}
        {queries.length > 0 && <code>Request history · {queries.slice(-6).join(' → ')}</code>}
        <Notice>
          {value.trim()
            ? queries.at(-1) === value.trim() && last.current === value.trim()
              ? 'Latest search · ' + value.trim()
              : 'Waiting for a pause…'
            : 'Enter a term. Press Enter to skip the delay.'}
        </Notice>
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
