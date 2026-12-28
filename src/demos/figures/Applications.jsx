import {
  ArrowRight,
  Calendar,
  Check,
  Minus,
  Plus,
  Star,
  ShoppingBag,
  CloudOff,
  Wifi,
} from 'lucide-react'
import './figures.css'

function Transition({ values: [from, to, reduced] }) {
  const tile = (name) => 'fig-paint ' + (name === 'Forest' ? 'style-1' : 'style-0')
  return (
    <div className="fig-row">
      <i className={tile(from)} />
      <ArrowRight size={17} />
      <i
        key={from + to + String(reduced)}
        className={
          tile(to) + ' fig-large ' + (reduced ? '' : from === to ? 'fig-grow' : 'fig-fade')
        }
      />
    </div>
  )
}

function Reviews({ report }) {
  const wait = report.First === 'Page fallback'
  return (
    <div className="fig-dialog">
      {wait ? (
        <span>Loading product…</span>
      ) : (
        <>
          <div className="fig-row">
            <i className="fig-paint style-1" />
            <strong>Woodland print</strong>
          </div>
          <span className="fig-row">
            {report.Reviews === 'Shown' ? (
              <>
                <Star size={15} fill="currentColor" />
                4.8 · 16 reviews
              </>
            ) : (
              report.Reviews
            )}
          </span>
        </>
      )}
    </div>
  )
}

function MenuSheet({ report, values: [open, flick, reduced] }) {
  return (
    <div className="fig-sheet">
      <span>Explore</span>
      <div
        className={reduced ? '' : 'fig-moving'}
        style={{ transform: 'translateY(' + (100 - parseInt(report.Destination, 10)) + '%)' }}
      >
        <i />
        <strong>Nearby places</strong>
        <span>Hilltop gardens</span>
        <span>Market square</span>
      </div>
    </div>
  )
}

function Switch({ name, value }) {
  return (
    <div className="fig-row">
      <strong>{name}</strong>
      <i className={'fig-switch ' + (value === 'On' ? 'is-on' : '')} />
      {value}
    </div>
  )
}

function Chart({ values: [host, loaded] }) {
  return (
    <div className="fig-dialog">
      <b>{host} · Orders</b>
      {[
        ['Jan', 18],
        ['Feb', 27],
        ['Mar', 39],
      ].map(([month, n]) => (
        <div className="fig-row" key={month}>
          <span>{month}</span>
          {loaded && <i className="fig-length" style={{ width: n + '%' }} />}
          <strong>{n}</strong>
        </div>
      ))}
    </div>
  )
}

export default {
  'checking-a-svelte-component': ({ values: [taps], report }) => (
    <div className="fig-dialog">
      <div className="fig-row">
        <strong>Counter.svelte</strong>
        <span>
          {taps} {taps === 1 ? 'click' : 'clicks'}
        </span>
      </div>
      <div className="fig-row">
        <span className="fig-action">
          <Plus size={14} /> Count · {report['Screen shows']}
        </span>
        <span className="fig-muted">Value · {report['Value in handler']}</span>
      </div>
      <span className="fig-muted">
        {report['Screen shows'] === taps
          ? 'Counter updates with each click'
          : report['Value in handler']
            ? 'The view is still showing the old value'
            : 'The counter missed the click'}
      </span>
    </div>
  ),
  'derived-values-in-svelte': ({ values: [copies, price], report }) => (
    <div className="fig-page">
      <strong>Reading room · Basket</strong>
      <div className="fig-row">
        <i className="fig-paint style-1" />
        <b>Field notes</b>
        <span>
          {copies} × {price}
        </span>
      </div>
      <div className="fig-row">
        <ShoppingBag size={16} /> Total
        <span>
          <b>{report.Displayed}</b>
        </span>
      </div>
      <span className="fig-muted">
        {report.Check === 'Stale total'
          ? 'Check the total · expected ' + report.Expected
          : 'Total matches the basket'}
      </span>
    </div>
  ),
  'reusable-component-contracts': ({ values: [n, action, disabled], report }) => (
    <div className="fig-row">
      <b>Qty {n}</b>
      <ArrowRight size={15} />
      <span className={'fig-action ' + (disabled ? 'quiet' : '')}>
        <Minus size={15} />
        {report.Value}
        <Plus size={15} />
      </span>
      {disabled && <span>Locked</span>}
    </div>
  ),
  'react-composition-patterns': ({ values: [mode, help], report }) => (
    <div className="fig-dialog">
      <strong>Delivery address</strong>
      <span className={mode === 'Edit' ? 'fig-input' : ''}>12 River Road</span>
      {help && <span className="fig-muted">Address help</span>}
      <span className="fig-action">{report.Action}</span>
    </div>
  ),
  'react-view-transitions': Transition,
  'nextjs-app-router-boundaries': Reviews,
  'vue-component-design': ({ values: [guest, attending] }) => (
    <div className="fig-dialog">
      {Object.entries({ Sal: true, Noor: false, Mae: true, [guest]: attending }).map(
        ([name, yes]) => (
          <div className="fig-row" key={name}>
            {yes ? <Check size={16} /> : <Minus size={16} />}
            <strong>{name}</strong>
            {yes ? 'Going' : 'Declined'}
          </div>
        ),
      )}
    </div>
  ),
  'vue-composables': ({ report }) => (
    <div className="fig-row">
      {[10, 25, 45, 70, 85].map((price) => (
        <span key={price} className={'fig-chip ' + (price <= report.Limit ? 'picked' : '')}>
          {price}
        </span>
      ))}
    </div>
  ),
  'pinia-stores': ({ values: [books, pens], report }) => (
    <div className="fig-dialog">
      <div className="fig-row">
        <ShoppingBag size={16} />
        <strong>Basket ({report.Badge})</strong>
      </div>
      <span>
        Notebooks × {books} · Pens × {pens}
      </span>
      <span className="fig-action">{report.Badge ? report.Subtotal : 'Basket empty'}</span>
    </div>
  ),
  'vue-router-navigation': ({ report }) => (
    <div className="fig-dialog">
      <span className="fig-input">{report.Requested}</span>
      <strong>{report.Visible}</strong>
    </div>
  ),
  'debug-vue-updates': ({ report }) => (
    <div className="fig-dialog">
      <span className="fig-input">red shoes</span>
      <div className="fig-row">
        <i className="fig-paint style-3" />
        <span>Results for {report.Shown}</span>
      </div>
    </div>
  ),
  'vue-component-tests': ({ report }) => (
    <div className="fig-row">
      <span className="fig-action">{report.Screen}</span>
    </div>
  ),
  'native-expo-screens': ({ values: [inset, gap] }) => (
    <div className="fig-device">
      <span className="fig-action">Continue</span>
      <div style={{ height: gap }} />
      <div className="fig-inset" style={{ height: inset }} />
    </div>
  ),
  'expo-gesture-animation': MenuSheet,
  'expo-router-links': ({ report }) => (
    <div className="fig-dialog">
      <span className="fig-muted">{report.Path}</span>
      <span className="fig-row">
        <Calendar size={16} />
        {report.Screen}
      </span>
    </div>
  ),
  'swiftui-state-and-bindings': ({ report }) => (
    <div className="fig-dialog">
      <Switch name="Editor" value={report.Editor} />
      <Switch name="Summary" value={report.Parent} />
    </div>
  ),
  'expo-data-fetching': ({ values: [connection], report }) => (
    <div className="fig-dialog">
      <span className="fig-row">
        {connection === 'Online' ? <Wifi size={17} /> : <CloudOff size={17} />}
        <strong>{report.Display}</strong>
      </span>
      {report.Display !== 'No timetable available' && (
        <span className="fig-row">
          09:40 <ArrowRight size={16} /> East station
        </span>
      )}
    </div>
  ),
  'expo-dom-components': Chart,
  'search-engine-visibility': ({ values: [status, allowed] }) => (
    <div className="fig-dialog">
      <b>Search preview</b>
      {status === 'Public' && allowed ? (
        <>
          <span className="fig-muted">studio.example/classes/clay</span>
          <strong>Clay classes · Book a class</strong>
        </>
      ) : (
        <span>Listing unavailable</span>
      )}
    </div>
  ),
  'browser-compatibility-review': ({ report }) => (
    <div className="fig-dialog">
      <span className="fig-input">studio.example/classes</span>
      <span className="fig-row">
        {report.Method === 'Clipboard write' && <Check size={15} />}
        {report.Feedback}
      </span>
    </div>
  ),
}
