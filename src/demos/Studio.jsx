import { useState, useId } from 'react'
import { Download, FileImage, LampDesk, TriangleAlert } from 'lucide-react'
import { Options, Slider, Toggle, useReducedMotion } from './Controls'
import './studio.css'

export function Paths() {
  const [root, setRoot] = useState('/handbook/')
  const [base, setBase] = useState('/')
  const expected = root + 'assets/cover.svg'
  const resolved = new URL(base + 'assets/cover.svg', 'https://demo.example' + root).pathname
  const found = expected === resolved
  return (
    <div className="studio-demo">
      <div className="studio-display path-display">
        <div className="address-strip">demo.example{root}</div>
        {found ? <FileImage size={68} /> : <TriangleAlert size={60} />}
        <strong role="status">{found ? '200 · Cover found' : '404 · Missing cover'}</strong>
        <code>{resolved}</code>
        <small>Actual file · {expected}</small>
      </div>
      <div className="studio-settings">
        <h3>Site address</h3>
        <small>Where did you publish the site?</small>
        <Options
          label="Site folder"
          values={['/handbook/', '/']}
          selected={root}
          choose={setRoot}
        />
        <small>Which base did you use when building?</small>
        <Options
          label="Vite base"
          values={['/', '/handbook/', './']}
          selected={base}
          choose={setBase}
        />
        <code>{"base: '" + base + "'"}</code>
        <p>
          {found
            ? 'The browser is asking for the file in the right folder.'
            : 'Try matching both paths, or choose ./ for this page.'}
        </p>
      </div>
    </div>
  )
}

const colours = {
  Save: ['bg-blue-700 text-white', '#1d4ed8', '#fff'],
  Cancel: ['bg-slate-100 text-slate-900', '#f1f5f9', '#0f172a'],
  Delete: ['bg-red-700 text-white', '#b91c1c', '#fff'],
}
export function Variants() {
  const [mode, setMode] = useState('Save')
  const [padding, setPadding] = useState(5)
  const [rounded, setRounded] = useState(true)
  const [off, setOff] = useState(false)
  const [last, record] = useState('')
  const [classes, background, color] = colours[mode]
  return (
    <div className="studio-demo">
      <div className="studio-display">
        <small>Button preview</small>
        <button
          style={{
            background,
            color,
            padding: '0.75rem ' + padding * 0.25 + 'rem',
            borderRadius: rounded ? 12 : 0,
            opacity: off ? 0.5 : 1,
            fontWeight: 600,
          }}
          disabled={off}
          onClick={() => record(mode)}
        >
          {mode}
        </button>
        <code>
          {classes +
            ' px-' +
            padding +
            ' py-3 ' +
            (rounded ? 'rounded-xl' : 'rounded-none') +
            ' font-semibold disabled:opacity-50'}
        </code>
        <small role="status">
          {off
            ? 'The button is disabled.'
            : last
              ? last + ' pressed · Sample only'
              : 'Try clicking the button.'}
        </small>
      </div>
      <div className="studio-settings">
        <h3>Button styles</h3>
        <Options
          label="Button purpose"
          values={Object.keys(colours)}
          selected={mode}
          choose={(v) => {
            setMode(v)
            record('')
          }}
        />
        <Slider label="Side padding" min={2} max={8} value={padding} set={setPadding} />
        <Toggle checked={rounded} set={setRounded}>
          Rounded corners
        </Toggle>
        <Toggle checked={off} set={setOff}>
          Disabled
        </Toggle>
      </div>
    </div>
  )
}

const sales = [
  ['East', 'Mon', 480],
  ['West', 'Mon', 235],
  ['East', 'Tue', 302],
  ['West', 'Tue', 368],
  ['East', 'Wed', 418],
  ['West', 'Wed', 255],
]
export function Sheet() {
  const [filter, choose] = useState('All')
  const [chart, toggle] = useState(true)
  const rows = sales.filter((row) => filter === 'All' || row[0] === filter)
  const csv = 'Region,Day,Sales\r\n' + rows.map((row) => row.join(',')).join('\r\n')
  return (
    <div className="studio-demo">
      <div className="studio-settings">
        <h3>Shop sales</h3>
        <Options
          label="Region"
          values={['All', 'East', 'West']}
          selected={filter}
          choose={choose}
        />
        <Toggle checked={chart} set={toggle}>
          Show bars
        </Toggle>
        <a
          className="btn primary"
          href={'data:text/csv;charset=utf-8,' + encodeURIComponent(csv)}
          download={'sales-' + filter + '.csv'}
        >
          <Download size={16} /> Download {rows.length} rows
        </a>
        <small>This local example uses six sample rows.</small>
      </div>
      <div className="studio-display">
        <strong role="status">
          ${rows.reduce((n, row) => n + row[2], 0).toLocaleString('en')} in sales
        </strong>
        <table className="sales-table">
          <thead>
            <tr>
              <th>Day</th>
              <th>Shop</th>
              <th>Sales</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([name, day, value]) => (
              <tr key={name + day}>
                <td>{day}</td>
                <td>{name}</td>
                <td>
                  <span style={{ '--share': chart ? value / 5 + '%' : '0%' }}>${value}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export function Lamp() {
  const [angle, rotate] = useState(12)
  const [still, freeze] = useState(false)
  const [on, light] = useState(true)
  const reduce = useReducedMotion()
  const beam = useId()
  return (
    <div className="studio-demo">
      <div
        className="studio-display lamp"
        onPointerMove={(e) => {
          if (still || reduce || e.pointerType !== 'mouse') return
          const r = e.currentTarget.getBoundingClientRect()
          rotate(Math.round(48 * (0.5 - (e.clientX - r.left) / r.width)))
        }}
      >
        <svg
          viewBox="0 0 340 260"
          role="img"
          aria-label={'Desk lamp at ' + angle + ' degrees, ' + (on ? 'on' : 'off')}
        >
          <defs>
            <linearGradient id={beam} x2="0" y2="1">
              <stop stopColor="#ffedac" stopOpacity=".73" />
              <stop offset="1" stopColor="#ffcc8d" stopOpacity="0" />
            </linearGradient>
          </defs>
          <ellipse cx="180" cy="230" rx="135" ry="12" fill="#0005" />
          <path
            d="M100 222L46 106L183 42"
            fill="none"
            stroke="#becfcd"
            strokeWidth="12"
            strokeLinejoin="round"
          />
          <path d="M80 225L25 101L173 32" fill="none" stroke="#738585" strokeWidth="3" />
          <circle cx="44" cy="105" r="13" fill="#52625f" stroke="#b8cbc7" strokeWidth="4" />
          <path d="M45 230Q48 211 95 211T145 230Z" fill="#57a58d" />
          <g transform={'rotate(' + angle + ' 189 65)'}>
            {on && <path d="M145 98L230 98L315 270H64Z" fill={'url(#' + beam + ')'} />}
            <circle cx="188" cy="99" r="17" fill={on ? '#fff3b7' : '#879790'} />
            <rect x="170" y="20" width="35" height="46" rx="8" fill="#7bb29e" />
            <path d="M128 98C135 12 240 12 248 98Z" fill="#62b9a0" />
            <path d="M189 34Q240 39 248 98H211Q213 52 189 34" fill="#368c77" />
            <rect x="125" y="94" width="126" height="8" rx="4" fill="#aae0c7" />
          </g>
        </svg>
      </div>
      <div className="studio-settings">
        <small>Product study · 01</small>
        <h3>Reading light</h3>
        <button className="btn primary" aria-pressed={on} onClick={() => light(!on)}>
          <LampDesk size={18} /> Light {on ? 'on' : 'off'}
        </button>
        <Slider
          label="Tilt"
          min={-24}
          max={24}
          suffix="°"
          value={angle}
          set={rotate}
          disabled={still}
        />
        <Toggle checked={still} set={freeze}>
          Freeze angle
        </Toggle>
        <small>Local illustration of a Spline interaction. No scene download.</small>
      </div>
    </div>
  )
}

const framePaint = { Moss: '#72d29a', Tangerine: '#ff9148', Ice: '#9ac4fc' }
const tubes = [
  [
    [-42, 33, 0],
    [-66, -52, 0],
  ],
  [
    [-66, -52, 0],
    [57, -58, 0],
  ],
  [
    [-42, 33, 0],
    [64, -36, 0],
  ],
  [
    [52, -70, 0],
    [90, 33, 0],
  ],
  [
    [-70, -66, 0],
    [-66, -52, 0],
  ],
  ...[-9, 9].flatMap((z) => [
    [
      [-66, -52, 0],
      [-120, 33, z],
    ],
    [
      [-42, 33, 0],
      [-120, 33, z],
    ],
    [
      [64, -36, 0],
      [98, 33, z],
    ],
  ]),
]
export function Frame() {
  const [colour, paint] = useState('Tangerine')
  const [angle, turn] = useState(-22)
  const [zoom, magnify] = useState(100)
  const a = (angle * Math.PI) / 180
  const project = ([x, y, z]) => {
    const d = x * Math.sin(a) + z * Math.cos(a)
    const scale = ((zoom / 100) * 525) / (525 - d)
    return [(x * Math.cos(a) - z * Math.sin(a)) * scale, (y + d * 0.17) * scale, d]
  }
  const paths = tubes
    .map((pair) => pair.map(project))
    .sort(([a, b], [c, d]) => a[2] + b[2] - c[2] - d[2])
  return (
    <div className="studio-demo">
      <div className="studio-display lamp">
        <svg viewBox="-190 -142 380 258" role="img" aria-label={colour + ' road bike frame'}>
          <ellipse cx="0" cy="82" rx="139" ry="6" fill="#0004" />
          {paths.map(([u, v], i) => (
            <g key={i} strokeLinecap="round">
              {['#111824', framePaint[colour], '#ffffff55'].map((stroke, j) => (
                <line
                  key={j}
                  x1={u[0]}
                  y1={u[1] - Number(j === 2) * 2}
                  x2={v[0]}
                  y2={v[1] - Number(j === 2) * 2}
                  stroke={stroke}
                  strokeWidth={[12, 9, 2][j]}
                />
              ))}
            </g>
          ))}
        </svg>
      </div>
      <div className="studio-settings">
        <small>Frame configurator</small>
        <h3>Road series 01</h3>
        <Options
          label="Frame paint"
          values={Object.keys(framePaint)}
          selected={colour}
          choose={paint}
        />
        <Slider label="Turn frame" min={-80} max={80} value={angle} set={turn} suffix="°" />
        <Slider label="Zoom" min={70} max={115} value={zoom} set={magnify} suffix="%" />
        <small>Projected from 3D points here. The code tab uses React Three Fiber.</small>
      </div>
    </div>
  )
}

// A constructed study of a clay face. No reference photographs or face data.
function sculpture(yaw, depth, views, mesh, overlay = false) {
  const points = [],
    faces = []
  const cols = 30,
    rows = 24,
    a = (yaw * Math.PI) / 180
  for (let i = 0; i <= rows; i++) {
    const v = ((i + 0.15) / (rows + 0.3)) * Math.PI
    const y = -98 * Math.cos(v)
    for (let j = 0; j < cols; j++) {
      const u = (j / cols) * Math.PI * 2
      const x = Math.sin(u) * Math.sin(v) * (y > 12 ? 76 - (y - 12) * 0.25 : 76)
      const bump = (cx, cy, w, h) => Math.exp(-(((x - cx) / w) ** 2 + ((y - cy) / h) ** 2))
      const relief =
        bump(0, 15, 11, 14) * 22 +
        bump(0, -3, 10, 28) * 10 +
        bump(0, 45, 23, 5) * 7 +
        bump(0, 67, 21, 14) * 9 +
        [-1, 1].reduce(
          (n, s) =>
            n -
            bump(26 * s, -5, 16, 9) * 12 +
            bump(26 * s, -18, 19, 7) * 6 +
            bump(34 * s, 17, 18, 14) * 6,
          0,
        )
      const z = Math.cos(u) * Math.sin(v) * 69 + (Math.cos(u) > 0 ? (depth * relief) / 100 : 0)
      points.push([x * Math.cos(a) + z * Math.sin(a), y, z * Math.cos(a) - x * Math.sin(a)])
    }
  }
  for (let i = 0; i < rows; i++)
    for (let j = 0; j < cols; j++) {
      const link = (row, col) => points[row * cols + (col % cols)]
      const corners = [link(i, j), link(i, j + 1), link(i + 1, j + 1), link(i + 1, j)]
      const [p, q, r] = corners
      const [x, y, z] = q.map((value, k) => value - p[k])
      const [b, c, d] = r.map((value, k) => value - p[k])
      const normal = [y * d - z * c, z * b - x * d, x * c - y * b]
      if (normal[2] < 0) continue
      const brightness =
        (normal[2] * 0.7 - normal[0] * 0.44 - normal[1] * 0.54) / Math.hypot(...normal)
      const visible = Math.min(j, cols - 1 - j) < views
      faces.push(
        <polygon
          key={i * cols + j}
          points={corners.map(([x, y]) => x.toFixed(2) + ',' + y.toFixed(2)).join(' ')}
          fill={
            overlay ? 'none' : visible ? 'hsl(32 32% ' + (44 + 42 * brightness) + '%)' : '#515a6c'
          }
          stroke={overlay ? '#c0fff8' : !visible ? '#697997' : mesh ? '#312b24' : 'none'}
          strokeWidth=".42"
        />,
      )
    }
  return faces
}

export function Bust() {
  const [angle, setAngle] = useState(30)
  const [depth, shape] = useState(93)
  const [wire, draw] = useState(false)
  return (
    <div className="studio-demo">
      <div className="studio-display lamp sculpture">
        <svg
          viewBox="-123 -110 246 220"
          role="img"
          aria-label={'Clay study viewed at ' + angle + ' degrees'}
        >
          {sculpture(angle, depth, 15, wire)}
        </svg>
        <small>Clay study · Synthetic shape</small>
      </div>
      <div className="studio-settings">
        <h3>Face proportions</h3>
        <Slider label="Feature depth" min={0} max={135} value={depth} set={shape} suffix="%" />
        <Slider label="View angle" min={-110} max={110} value={angle} set={setAngle} suffix="°" />
        <Toggle checked={wire} set={draw}>
          Show surface lines
        </Toggle>
        <small>
          Compare a flat face with a deeper profile. Turn sideways to see the difference.
        </small>
      </div>
    </div>
  )
}

export function Coverage() {
  const [views, choose] = useState('Front')
  const [check, compare] = useState(false)
  const [angle, turn] = useState(72)
  const references = { Front: [0], Sides: [-50, 0, 50], Around: [-140, -80, -30, 0, 30, 80, 140] }[
    views
  ]
  const known = { Front: 6, Sides: 10, Around: 15 }[views]
  const selected = check ? 68 : angle
  const yaw = (degrees) => (degrees * Math.PI) / 180
  return (
    <div className="sample coverage-study">
      <div className="lab-between">
        <b>Museum survey · Clay bust</b>
        <small>
          {references.length} input {references.length === 1 ? 'view' : 'views'}
        </small>
      </div>
      <Options
        label="Reference views"
        values={['Front', 'Sides', 'Around']}
        selected={views}
        choose={choose}
      />
      <div className="coverage-pair">
        <div>
          <svg
            viewBox="-92 -85 184 170"
            role="img"
            aria-label={
              'Camera positions at ' +
              references.join(', ') +
              ' degrees. A separate check at 68 degrees.'
            }
          >
            <circle r="65" stroke="currentColor" strokeDasharray="2 5" fill="none" />
            {references.map((d) => (
              <g transform={'rotate(' + d + ')'} key={d}>
                <path d="M0 65 L-25 13 H25 Z" opacity=".17" fill="var(--ink)" />
                <rect x="-7" y="60" width="14" height="10" rx="2" fill="var(--ink)" />
                <path d="M-3 61v-4h6v4" fill="var(--ink)" />
              </g>
            ))}
            <g transform="rotate(68)">
              <path d="M0 0V65" stroke="currentColor" strokeDasharray="2 2" />
              <circle cy="65" r="5" fill="var(--sheet)" stroke="currentColor" strokeWidth="2" />
            </g>
            <ellipse rx="21" ry="28" fill="#ae8259" />
            <path d="M-5 23L0 35 5 23" fill="#ce9a68" />
            <ellipse rx="15" ry="16" cy="-6" fill="#deb993" />
          </svg>
          <small>
            Squares · Reference views
            <br />
            Circle · Held-out angle
          </small>
        </div>
        <div className="studio-display lamp sculpture">
          <svg
            viewBox="-124 -110 248 220"
            role="img"
            aria-label={
              'Predicted geometry at ' + selected + ' degrees. Blue indicates missing coverage.'
            }
          >
            {sculpture(selected, { Front: 42, Sides: 82, Around: 100 }[views], known, false)}
            {check && <g opacity=".62">{sculpture(68, 100, 15, true, true)}</g>}
          </svg>
          <small>{check ? 'Check view · 68°' : 'Estimated surface · ' + angle + '°'}</small>
        </div>
      </div>
      <Toggle checked={check} set={compare}>
        Overlay the reserved reference angle
      </Toggle>
      <Slider
        label="Inspection angle"
        min={-110}
        max={110}
        value={selected}
        set={turn}
        suffix="°"
        disabled={check}
      />
      <small>
        {check
          ? 'Compare the light reference mesh with the nose and cheek outline.'
          : 'Blue shows surface areas outside this example’s viewing coverage.'}{' '}
        The angles and estimated shapes are synthetic. No photos are processed.
      </small>
    </div>
  )
}
