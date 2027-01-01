import { useId, useState, useRef } from 'react'
import {
  ChevronDown,
  ArrowUp,
  ArrowLeft,
  MoreHorizontal,
  Layers3,
  FileCode2,
  FolderOpen,
  History,
  LayoutGrid,
  CircleCheck,
} from 'lucide-react'
import { Toggle, Options, Camera, Notice, Owl } from './Controls'

export function Review() {
  const [fixed, setFixed] = useState(false)
  const [status, change] = useState(false)
  return (
    <>
      <Options
        label="Checkout"
        values={['Original', 'Revised']}
        selected={fixed ? 'Revised' : 'Original'}
        choose={(v) => {
          setFixed(v === 'Revised')
          change(false)
        }}
      />
      <div className="sample">
        <div className="lab-between">
          <strong>Checkout</strong>
          <span>$42.00</span>
        </div>
        {fixed && !status && (
          <Notice bad>
            Payment declined. Your order is saved. Choose a different payment method to continue.
          </Notice>
        )}
        <div className="order-record">
          <b>Field notes · Box set</b>
          <small>1 item · Standard delivery</small>
        </div>
        {status ? (
          <Notice>Payment method changed. Ready to retry.</Notice>
        ) : (
          <>
            <button className={'btn ' + (fixed ? 'primary' : '')} onClick={() => change(true)}>
              {fixed ? 'Change payment method' : 'Continue'}
            </button>
            {!fixed && <small>Transaction error 05</small>}
          </>
        )}
      </div>
      <Notice>
        {fixed
          ? 'The error comes first, says what was kept, and names the next action.'
          : 'Audit finding · The generic action hides how to fix the payment error.'}
      </Notice>
    </>
  )
}
export function Shipping() {
  const hint = useId(),
    [sent, show] = useState(null)
  return (
    <form
      className="sample shipping-fields"
      onChange={() => show(null)}
      onSubmit={(e) => {
        e.preventDefault()
        show(Array.from(new FormData(e.currentTarget)))
      }}
    >
      <div className="lab-between">
        <b>Parcel form</b>
        <small>Local only · use fictional details</small>
      </div>
      <fieldset>
        <legend>Delivery speed</legend>
        <label className="toggle">
          <input type="radio" name="speed" value="standard" defaultChecked />
          Standard
        </label>
        <label className="toggle">
          <input type="radio" name="speed" value="express" />
          Express
        </label>
      </fieldset>
      <div className="shipping-pair">
        <label>
          Sample street
          <input
            name="street"
            autoComplete="off"
            required
            defaultValue="17 Garden Way"
            maxLength={42}
          />
        </label>
        <label>
          Postcode
          <input
            name="postcode"
            autoComplete="off"
            required
            inputMode="numeric"
            pattern="[0-9]{5}"
            title="Enter five digits"
            aria-describedby={hint}
            placeholder="10115"
          />
        </label>
      </div>
      <small id={hint}>
        Use five digits for this example. Submit a blank field to try native validation.
      </small>
      <label>
        Courier note (optional)
        <input
          name="note"
          maxLength={50}
          autoComplete="off"
          placeholder="Leave this blank to see an empty value"
        />
      </label>
      <label className="toggle">
        <input type="checkbox" name="gift" value="yes" />
        Include gift wrap
      </label>
      <label className="toggle">
        <input type="checkbox" name="fragile" value="yes" defaultChecked disabled />
        Fragile (disabled)
      </label>
      <button className="btn primary" type="submit">
        Inspect form data
      </button>
      <div aria-live="polite">
        {sent ? (
          <>
            <b>What the browser would send</b>
            <div className="mini-ledger">
              {sent.flatMap(([name, value]) => [
                <span key={name}>{name}</span>,
                <code key={'value-' + name}>{JSON.stringify(value)}</code>,
              ])}
            </div>
            <small>
              Disabled fields and unchecked boxes are omitted. A blank text value still appears.
            </small>
          </>
        ) : (
          <small>No data leaves this example.</small>
        )}
      </div>
    </form>
  )
}
export function Address() {
  const hint = useId()
  const [locale, choose] = useState('English')
  const [street, setStreet] = useState('12 Garden Road')
  const [postal, setPostal] = useState('')
  const [state, setState] = useState('')
  const postcode = useRef(null)
  const de = locale === 'Deutsch'
  const update = (set) => (e) => {
    set(e.target.value)
    setState('')
  }
  return (
    <>
      <Options
        label="Form language"
        values={['English', 'Deutsch']}
        selected={locale}
        choose={choose}
      />
      <form
        className="sample"
        lang={de ? 'de' : 'en'}
        onSubmit={(e) => {
          e.preventDefault()
          if (!/^\d{5}$/.test(postal)) {
            setState('error')
            postcode.current.focus()
            return
          }
          setState('ok')
        }}
      >
        <label>
          {de ? 'Straße und Hausnummer' : 'Street address'}
          <input required name="street" value={street} onChange={update(setStreet)} />
        </label>
        <label>
          {de ? 'Postleitzahl der gewünschten Lieferadresse' : 'Delivery postcode'}
          <input
            ref={postcode}
            value={postal}
            name="postcode"
            onChange={update(setPostal)}
            inputMode="numeric"
            placeholder="10115"
            aria-invalid={state === 'error'}
            aria-describedby={hint}
          />
        </label>
        <small id={hint} className={state === 'error' ? 'bad' : ''}>
          {de ? 'Bitte fünf Ziffern eingeben.' : 'Use exactly five digits for this sample address.'}
        </small>
        <button type="submit" className="btn primary">
          {de ? 'Adresse prüfen' : 'Check address'}
        </button>
        {state === 'ok' && (
          <Notice>
            {de ? 'Gültige Angaben' : 'Valid format'} · {street} · {postal}
          </Notice>
        )}
        {state === 'error' && (
          <Notice bad>
            {de
              ? 'Postleitzahl prüfen. Die Straße wurde beibehalten.'
              : 'Check the postcode. Your street address is still here.'}
          </Notice>
        )}
      </form>
    </>
  )
}
const tasks = [
  ['Verify export', 'Overdue'],
  ['Check stock', 'Today'],
  ['Confirm delivery', 'Overdue'],
]
export function Queue() {
  const [mode, setMode] = useState('Simplified')
  const [filter, setFilter] = useState(false)
  const [current, open] = useState(null)
  const [menu, expand] = useState('')
  const [note, report] = useState('')
  function action(value) {
    report(value)
    expand('')
  }
  return (
    <>
      <Options
        label="Queue layout"
        values={['Crowded', 'Simplified']}
        selected={mode}
        choose={(v) => {
          setMode(v)
          expand('')
        }}
      />
      <div className="sample">
        {current ? (
          <>
            <strong>{current}</strong>
            <p>Owner · Operations team</p>
            <button className="btn" onClick={() => open(null)}>
              <ArrowLeft size={14} />
              Return to queue
            </button>
          </>
        ) : (
          <>
            <Toggle checked={filter} set={setFilter}>
              Only overdue tasks
            </Toggle>
            {tasks
              .filter(([, status]) => !filter || status === 'Overdue')
              .map(([name, status]) => (
                <div key={name} className="queue-row">
                  <div className="lab-between">
                    <span>
                      <b>{name}</b>
                      <small>{status}</small>
                    </span>
                    <div className="lab-row">
                      <button className="btn" onClick={() => open(name)}>
                        Open
                      </button>
                      {mode === 'Simplified' && (
                        <button
                          className="icon-btn"
                          aria-expanded={menu === name}
                          aria-label={'More actions for ' + name}
                          onClick={() => expand(menu === name ? '' : name)}
                        >
                          <MoreHorizontal size={17} />
                        </button>
                      )}
                    </div>
                  </div>
                  {(mode === 'Crowded' || menu === name) && (
                    <div className="lab-actions">
                      <button className="btn" onClick={() => action(name + ' assigned to you.')}>
                        Assign to me
                      </button>
                      <button className="btn" onClick={() => action(name + ' flagged for review.')}>
                        Flag
                      </button>
                      <button
                        className="btn"
                        onClick={() =>
                          action('Last change to ' + name.toLowerCase() + ' · yesterday')
                        }
                      >
                        History
                      </button>
                    </div>
                  )}
                </div>
              ))}
            {note && <Notice>{note}</Notice>}
          </>
        )}
      </div>
    </>
  )
}

export function Tabs() {
  const uid = useId()
  const [index, select] = useState(0)
  const tabs = useRef([])
  const labels = ['Overview', 'Files', 'Activity']
  return (
    <section className="sample tabs">
      <div className="project-intro">
        <span>
          <Layers3 size={23} />
        </span>
        <div>
          <small>Studio project</small>
          <strong>Atlas · Design system</strong>
        </div>
        <span className="version">v1.0</span>
      </div>
      <div role="tablist" aria-label="Project view" className="tab-list">
        {labels.map((label, i) => (
          <button
            id={uid + '-tab-' + i}
            key={label}
            ref={(el) => {
              tabs.current[i] = el
            }}
            role="tab"
            tabIndex={i === index ? 0 : -1}
            aria-selected={i === index}
            aria-controls={uid + '-panel-' + i}
            onKeyDown={(e) => {
              const goto = { ArrowRight: (i + 1) % 3, ArrowLeft: (i + 2) % 3, Home: 0, End: 2 }[
                e.key
              ]
              if (goto !== undefined) {
                e.preventDefault()
                select(goto)
                tabs.current[goto].focus()
              }
            }}
            onClick={() => select(i)}
          >
            {i === 0 ? (
              <LayoutGrid size={16} />
            ) : i === 1 ? (
              <FolderOpen size={16} />
            ) : (
              <History size={16} />
            )}
            {label}
          </button>
        ))}
        <span className="tab-indicator" style={{ transform: 'translateX(' + index * 100 + '%)' }} />
      </div>
      {[
        'The first release brings together reusable colour tokens, typography, and the new component library.',
        'tokens.css · type.css · components.md',
        '10:15 — Mia added the colour tokens. 11:32 — Arun reviewed the button states.',
      ].map((body, i) => (
        <div
          tabIndex="0"
          role="tabpanel"
          aria-labelledby={uid + '-tab-' + i}
          id={uid + '-panel-' + i}
          hidden={i !== index}
          key={i}
        >
          <small>{['Project brief', '3 files', 'Today'][i]}</small>
          {i === 0 ? (
            <>
              <p>{body}</p>
              <div className="token-strip" aria-label="Colour palette" role="img">
                {['#dcead2', '#92c89a', '#378571', '#195952', '#17293a', '#b2a0f8', '#e8d2a1'].map(
                  (colour) => (
                    <span key={colour} style={{ background: colour }} />
                  ),
                )}
              </div>
            </>
          ) : i === 1 ? (
            <div className="files-view">
              {body.split(' · ').map((file) => (
                <div key={file}>
                  <FileCode2 size={16} /> {file}
                </div>
              ))}
            </div>
          ) : (
            <div className="files-view">
              {body.split('. ').map((event) => (
                <div key={event}>
                  <CircleCheck size={16} /> {event}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </section>
  )
}
const sections = [
  ['Setup', 'Choose a project folder and check that Node.js is available.'],
  ['Installation', 'Install the locked dependencies with npm ci.'],
  ['Configuration', 'Check the asset base for your hosting path.'],
  [
    'Troubleshooting',
    'If an asset fails to load, compare its request path to the files in the build output.',
  ],
]
export function Pill() {
  const panel = useId()
  const [index, select] = useState(1)
  const [open, expand] = useState(false)
  const trigger = useRef(),
    heading = useRef()
  return (
    <div
      className="sample pill-demo"
      onKeyDown={(e) => {
        if (open && e.key === 'Escape') {
          e.preventDefault()
          e.stopPropagation()
          expand(false)
          trigger.current.focus()
        }
      }}
    >
      <div className="pill-nav">
        <button
          aria-expanded={open}
          aria-controls={panel}
          ref={trigger}
          onClick={() => expand(!open)}
        >
          {sections[index][0]}
          <ChevronDown size={16} />
        </button>
        <div id={panel} hidden={!open}>
          {sections.map(([label], i) => (
            <button
              key={label}
              aria-current={index === i ? 'location' : undefined}
              onClick={() => {
                select(i)
                expand(false)
                heading.current.focus()
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <h3 ref={heading} tabIndex="-1">
        {sections[index][0]}
      </h3>
      <p>{sections[index][1]}</p>
    </div>
  )
}
export function Hotspots() {
  const spots = [
    ['Shutter', 25, 19, 'Press halfway to focus, then fully to take the photograph.'],
    ['Lens', 50, 56, 'Turn the focus ring until the subject looks sharp.'],
    ['Viewfinder', 76, 30, 'Look through the finder to compose the frame.'],
  ]
  const [selected, setSelected] = useState('Lens')
  const [show, visible] = useState(true)
  return (
    <>
      <div className="sample">
        {show && (
          <div className="camera-diagram">
            <Camera />
            {spots.map(([name, x, y], i) => (
              <button
                aria-label={i + 1 + ' · ' + name + ' hotspot'}
                key={name}
                style={{ left: x + '%', top: y + '%' }}
                aria-pressed={selected === name}
                onClick={() => setSelected(name)}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
        <Options
          label="Camera parts"
          values={spots.map((s) => s[0])}
          selected={selected}
          choose={setSelected}
        />
        <Notice>{spots.find((s) => s[0] === selected)[3]}</Notice>
      </div>
      <Toggle checked={!show} set={(v) => visible(!v)}>
        Hide the illustration
      </Toggle>
    </>
  )
}
export function Scrolling() {
  const box = useRef(),
    title = useRef(),
    last = useRef()
  const [returned, mark] = useState(false)
  function jump(to) {
    const start = to === 'start',
      note = start ? title.current : last.current
    box.current.scrollTop = start ? 0 : box.current.scrollHeight
    note.focus({ preventScroll: true })
    mark(start)
  }
  return (
    <div className="sample">
      <div className="lab-between">
        <b>Reader shortcuts</b>
        <small>Try both jumps with Tab and Enter.</small>
      </div>
      <section
        role="region"
        aria-label="Sample article"
        tabIndex="0"
        className="inner-article"
        ref={box}
      >
        <h3 tabIndex="-1" ref={title}>
          Set up a local preview
        </h3>
        <button className="btn" onClick={() => jump('end')}>
          Jump to final section
        </button>
        <p>Read this guide before sharing a change with a reviewer.</p>
        {sections.map(([label, body]) => (
          <div key={label}>
            <b>{label}</b>
            <p>{body}</p>
          </div>
        ))}
        <h4 tabIndex="-1" ref={last}>
          Final checks
        </h4>
        <p>Open a direct link and try an interactive example.</p>
        <button className="btn primary" onClick={() => jump('start')}>
          Back to top <ArrowUp size={15} />
        </button>
      </section>
      <Notice>
        {returned
          ? 'Focus returned to the title. Press Tab to reach the shortcut.'
          : 'Scroll inside the article or jump to the end to find the return button.'}
      </Notice>
    </div>
  )
}
export function DockGuide() {
  const region = useRef(null)
  const [docked, move] = useState(false),
    [tip, reveal] = useState(false)
  const help = useId()
  return (
    <div className="sample">
      <div className="lab-between">
        <b>Sketchbook · First lesson</b>
        <button
          className="btn"
          onClick={() => {
            region.current.scrollTop = docked ? 0 : 146
          }}
        >
          {docked ? 'Return to intro' : 'Jump to lesson'}
        </button>
      </div>
      <section
        aria-label="Illustration lesson"
        role="region"
        tabIndex="0"
        className="sketch-scroll"
        ref={region}
        onScroll={(e) => {
          const y = e.currentTarget.scrollTop
          move((was) => y > (was ? 78 : 94))
        }}
      >
        <div className={'sketch-toolbar' + (docked ? ' compact' : '')}>
          <span>{docked ? 'Sketch tools' : 'Your guide'}</span>
          <button
            aria-controls={help}
            aria-label="Toggle guide tip"
            aria-expanded={tip}
            onClick={() => reveal((v) => !v)}
          >
            <Owl size={68} />
          </button>
        </div>
        <div className="sketch-reserve">
          <strong>Draw a landscape</strong>
          <small>Scroll to dock the owl in the toolbar.</small>
        </div>
        {[
          [
            '01 · Find the horizon',
            'Draw a light horizontal line about a third of the way down the page.',
          ],
          [
            '02 · Block in the hills',
            'Use two overlapping curves. Leave some sky between their highest points.',
          ],
          [
            '03 · Add a path',
            'Begin with a wide mark at the lower edge. Narrow it toward a distant hill.',
          ],
          [
            '04 · Place a tree',
            'Use one bold shape in the foreground and smaller ones near the horizon.',
          ],
          ['05 · Choose the light', 'Keep the shadows on the same side of each tree.'],
        ].map(([t, d]) => (
          <div key={t} className="sketch-step">
            <b>{t}</b>
            <p>{d}</p>
          </div>
        ))}
      </section>
      <div id={help} hidden={!tip}>
        <Notice>Leave the farthest hill lighter. It will look farther away.</Notice>
      </div>
      <small role="status">
        {docked
          ? 'Docked · same guide button, smaller size.'
          : 'Introduction · open the owl for a drawing tip.'}
      </small>
    </div>
  )
}
