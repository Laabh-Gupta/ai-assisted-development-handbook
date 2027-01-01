import { useEffect, useState, useRef, useId } from 'react'
import { RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react'
import { Notice, Options, Slider, useReducedMotion, Toggle } from './Controls'

const turn = Math.PI * 2
// A small polygon mesh projected to SVG, so the catalogue needs no WebGL context.
function torus(angle) {
  const points = []
  const pitch = 0.61,
    yaw = (angle / 360) * turn
  const nx = 28,
    ny = 12
  for (let i = 0; i < nx; i++) {
    const u = (turn * i) / nx
    for (let j = 0; j < ny; j++) {
      const v = (turn * j) / ny
      const x = (64 + 24 * Math.cos(v)) * Math.cos(u)
      const y = (64 + 24 * Math.cos(v)) * Math.sin(u)
      const z = 24 * Math.sin(v)
      const ry = y * Math.cos(pitch) - z * Math.sin(pitch)
      const rz = y * Math.sin(pitch) + z * Math.cos(pitch)
      points.push([
        x * Math.cos(yaw) + rz * Math.sin(yaw),
        ry,
        rz * Math.cos(yaw) - x * Math.sin(yaw),
      ])
    }
  }
  const faces = []
  for (let i = 0; i < nx; i++) {
    for (let j = 0; j < ny; j++) {
      const index = (col, row) => points[(col % nx) * ny + (row % ny)]
      const corners = [index(i, j), index(i + 1, j), index(i + 1, j + 1), index(i, j + 1)]
      const [a, b, c] = corners
      const [x, y, z] = b.map((n, k) => n - a[k])
      const [u, v, w] = c.map((n, k) => n - a[k])
      const normal = [y * w - z * v, z * u - x * w, x * v - y * u]
      const value = (0.3 * normal[0] - 0.58 * normal[1] + 0.75 * normal[2]) / Math.hypot(...normal)
      faces.push({
        key: i * ny + j,
        corners,
        depth: corners.reduce((s, p) => s + p[2], 0),
        shade: Math.round(44 + value * 30),
      })
    }
  }
  return { points, faces: faces.sort((a, b) => a.depth - b.depth) }
}
function Shape({ angle, mode }) {
  const { points, faces } = torus(angle)
  return (
    <svg viewBox="-114 -97 228 194" aria-hidden="true">
      {mode === 'Points'
        ? points.map(([x, y, z], i) => (
            <circle key={i} cx={x} cy={y} r={1.4 + z * 0.006} fill="var(--blue)" />
          ))
        : faces.map(({ corners, key, shade }) => (
            <polygon
              key={key}
              points={corners.map(([x, y]) => x.toFixed(2) + ',' + y.toFixed(2)).join(' ')}
              fill={mode === 'Wireframe' ? 'var(--sheet)' : 'hsl(226 78% ' + shade + '%)'}
              stroke={mode === 'Wireframe' ? 'currentColor' : 'hsl(226 74% ' + (shade - 6) + '%)'}
              strokeWidth=".7"
            />
          ))}
    </svg>
  )
}
// Each chair part is projected from an actual cuboid in world space.
function Chair({ angle }) {
  const radians = (angle * Math.PI) / 180,
    c = Math.cos(radians),
    s = Math.sin(radians)
  const project = ([x, y, z]) => {
    const depth = z * c - x * s
    return [x * c + z * s, y * 0.94 + depth * 0.342, depth * 0.94 - y * 0.342]
  }
  const faces = []
  function block(cx, cy, cz, w, h, d, fabric = false) {
    const points = Array.from({ length: 8 }, (_, i) =>
      project([
        cx + ((i & 1 ? 1 : -1) * w) / 2,
        cy + ((i & 2 ? 1 : -1) * h) / 2,
        cz + ((i & 4 ? 1 : -1) * d) / 2,
      ]),
    )
    const sides = [
      [0, 1, 3, 2],
      [4, 6, 7, 5],
      [0, 4, 5, 1],
      [2, 3, 7, 6],
      [0, 2, 6, 4],
      [1, 5, 7, 3],
    ]
    for (const side of sides) {
      const corners = side.map((i) => points[i])
      const [a, b, k] = corners
      const [u, v, w1] = b.map((n, i) => n - a[i]),
        [x, y, z] = k.map((n, i) => n - a[i])
      const normal = [v * z - w1 * y, w1 * x - u * z, u * y - v * x]
      if (normal[2] >= -0.01) continue
      const light = (0.5 * normal[0] + 0.74 * normal[1] - 0.42 * normal[2]) / Math.hypot(...normal)
      const tone = fabric
        ? 'hsl(157 27% ' + (35 + light * 21) + '%)'
        : 'hsl(28 48% ' + (48 + light * 23) + '%)'
      faces.push({
        poly: corners.map(([x, y]) => x.toFixed(2) + ',' + y.toFixed(2)).join(' '),
        z: corners.reduce((sum, p) => sum + p[2], 0) / 4,
        tone,
      })
    }
  }
  for (const x of [-40, 40]) {
    for (const z of [-36, 36]) block(x, 39, z, 8, 70, 8)
    block(x, -32, -36, 8, 80, 8)
    block(x, -9, 34, 7, 33, 7)
    block(x, -26, 0, 10, 6, 85)
  }
  block(0, 8, 0, 90, 10, 82)
  block(0, -2, 3, 72, 11, 72, true)
  block(0, -53, -36, 84, 34, 9)
  block(0, -53, -29, 70, 28, 7, true)
  return (
    <svg viewBox="-113 -91 226 192" aria-hidden="true">
      <ellipse cx="0" cy="69" rx="68" ry="22" fill="currentColor" opacity=".095" />
      {faces
        .sort((a, b) => a.z - b.z)
        .map((p, i) => (
          <polygon key={i} fill={p.tone} stroke={p.tone} strokeWidth=".48" points={p.poly} />
        ))}
    </svg>
  )
}
export function Model() {
  return <Turntable />
}
export function Furniture() {
  return <Turntable chair />
}
function Turntable({ chair = false }) {
  const [mode, setMode] = useState('Solid')
  const [angle, rotate] = useState(chair ? 30 : 15)
  const drag = useRef(null)
  const turnBy = (degrees) => {
    rotate((deg) => (deg + degrees + 360) % 360)
  }
  return (
    <>
      {!chair && (
        <Options
          label="Display mode"
          values={['Solid', 'Wireframe', 'Points']}
          selected={mode}
          choose={setMode}
        />
      )}
      <div className="sample">
        <div className="lab-between">
          <strong>{chair ? 'Oak lounge chair' : 'Torus study'}</strong>
          <small>
            {chair ? 'Product view' : mode} · {angle}°
          </small>
        </div>
        <div
          className="model"
          role="slider"
          tabIndex="0"
          aria-label={chair ? 'Chair rotation' : 'Horizontal rotation'}
          aria-valuemin={0}
          aria-valuemax={345}
          aria-valuenow={angle}
          aria-valuetext={angle + ' degrees'}
          onKeyDown={(e) => {
            const delta = {
              ArrowLeft: -15,
              ArrowRight: 15,
              ArrowUp: 15,
              ArrowDown: -15,
              Home: -angle,
              End: 345 - angle,
            }[e.key]
            if (delta !== undefined) {
              e.preventDefault()
              turnBy(delta)
            }
          }}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId)
            drag.current = { x: e.clientX, angle }
          }}
          onPointerMove={(e) => {
            if (drag.current)
              rotate(
                (((drag.current.angle + Math.round((e.clientX - drag.current.x) / 12) * 15) % 360) +
                  360) %
                  360,
              )
          }}
          onLostPointerCapture={() => {
            drag.current = null
          }}
        >
          {chair ? <Chair angle={angle} /> : <Shape angle={angle} mode={mode} />}
        </div>
        <div className="lab-actions">
          <button className="btn" onClick={() => turnBy(-15)} aria-label="Rotate left 15°">
            <ChevronLeft size={16} />
            15°
          </button>
          <button className="btn" onClick={() => turnBy(-angle)}>
            <RotateCcw size={14} />
            Reset
          </button>
          <button className="btn" onClick={() => turnBy(15)} aria-label="Rotate right 15°">
            15°
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <small>
        {chair
          ? 'Drag horizontally or focus the chair and use the arrow keys. Reset faces the seat forward.'
          : 'Change how the geometry is drawn without moving the camera.'}
      </small>
    </>
  )
}

export function Pump() {
  const reduced = useReducedMotion()
  const [failed, fail] = useState(false),
    [play, run] = useState(false),
    [part, inspect] = useState('Impeller')
  const still = failed || reduced
  const detail = {
    Impeller: 'The curved blades turn around the centre. Follow the highlighted blade as it moves.',
    Inlet: 'Water enters at the central opening, marked by the inner circle.',
    Outlet: 'The short pipe at the upper right carries flow out of the housing.',
  }
  return (
    <>
      <div className="sample">
        <div className="lab-between">
          <strong>Pump cutaway</strong>
          <small>
            {failed
              ? 'Fallback illustration'
              : reduced
                ? 'Reduced motion'
                : play
                  ? 'Running'
                  : 'Paused'}
          </small>
        </div>
        <svg
          className="pump-figure"
          viewBox="0 0 310 190"
          role="img"
          aria-label={'Pump cross-section. Selected part, ' + part}
        >
          <path
            d="M140 19H255V49H197Q224 121 170 158Q128 189 76 146Q43 116 63 61Q80 19 140 19Z"
            fill="#a4b7c7"
            stroke="#20394b"
            strokeWidth="4"
          />
          <rect
            x="217"
            y="19"
            width="38"
            height="30"
            fill={part === 'Outlet' ? '#f39e48' : '#83a3b8'}
          />
          <path d="M254 13V55" stroke="#315367" strokeWidth="9" />
          <circle cx="132" cy="95" r="66" fill="#173445" stroke="#e8f2f4" strokeWidth="2" />
          <g className={play && !still ? 'pump-spinning' : undefined}>
            {Array.from({ length: 7 }, (_, i) => (
              <path
                key={i}
                transform={'rotate(' + (i * 360) / 7 + ' 132 95)'}
                d="M131 82Q101 65 130 37Q143 37 150 43Q116 56 142 82Z"
                fill={i === 0 && part === 'Impeller' ? '#ffb15a' : '#86c8bf'}
              />
            ))}
          </g>
          <circle
            cx="132"
            cy="95"
            r="18"
            fill={part === 'Inlet' ? '#ffb15a' : '#c6dfed'}
            stroke="#0d202c"
            strokeWidth="3"
          />
          <circle cx="132" cy="95" r="8" fill="#183f50" />
        </svg>
        <Options label="Pump part" values={Object.keys(detail)} selected={part} choose={inspect} />
        <Notice>{detail[part]}</Notice>
      </div>
      <div className="lab-actions">
        <button className="btn primary" disabled={still} onClick={() => run((v) => !v)}>
          {still ? 'Still view' : play ? 'Pause impeller' : 'Play impeller'}
        </button>
        <Toggle
          checked={failed}
          set={(v) => {
            fail(v)
            run(false)
          }}
        >
          Simulate a failed animation load
        </Toggle>
      </div>
      <small>
        {still
          ? 'The illustrated parts and notes are still available.'
          : 'Compare the moving impeller with the labelled static view.'}
      </small>
    </>
  )
}

function vessel(u, v) {
  const radius =
    (30 + 29 * Math.sin(Math.PI * v) ** 2 - 17 * Math.exp(-(((v - 0.18) / 0.105) ** 2))) *
    (1 + 0.11 * Math.sin(9 * u + v * 4.7))
  return [155 + radius * Math.cos(u), 20 + v * 166 + radius * 0.19 * Math.sin(u)]
    .map((n) => n.toFixed(2))
    .join(',')
}
const rings = Array.from({ length: 38 }, (_, i) =>
  Array.from({ length: 97 }, (_, j) => vessel((j * turn) / 96, i / 37)).join(' '),
)
const ribs = Array.from({ length: 28 }, (_, i) =>
  Array.from({ length: 45 }, (_, j) => vessel((i * turn) / 28, j / 44)).join(' '),
)
export function Scan() {
  const [state, change] = useState('Ready'),
    [slice, setSlice] = useState(54)
  const reduced = useReducedMotion(),
    id = useId()
  const running = state === 'Scanning' && !reduced
  useEffect(() => {
    if (reduced && state === 'Scanning') change('Stopped')
  }, [reduced, state])
  const mesh = [...rings, ...ribs].map((points, i) => (
    <polyline points={points} key={i} fill="none" />
  ))
  return (
    <div className="sample">
      <div className="lab-between">
        <b>Ribbed vase · Wireframe</b>
        <small role="status">{running ? 'Scanning' : reduced ? 'Manual profile' : state}</small>
      </div>
      <div className="scan-study">
        <svg
          viewBox="0 0 310 210"
          role="img"
          aria-label="A sculpted vase with twisted vertical ribs and contour rings"
        >
          <defs>
            <clipPath id={id}>
              <rect
                y={running ? 0 : 13 + slice * 1.67}
                width="310"
                height="14"
                className={running ? 'sweep-clip' : undefined}
              />
            </clipPath>
          </defs>
          <g stroke="#76a198" strokeWidth=".68" opacity=".67">
            {mesh}
          </g>
          {(running || state !== 'Complete') && (
            <g stroke="#d4ff73" strokeWidth="1.32" clipPath={'url(#' + id + ')'}>
              {mesh}
            </g>
          )}
          {!running && state !== 'Complete' && (
            <line x1="45" x2="265" y1={20 + slice * 1.67} y2={20 + slice * 1.67} stroke="#caff5e" />
          )}
        </svg>
        {running && (
          <span
            className="scan-band"
            aria-hidden="true"
            onAnimationEnd={() => change('Complete')}
          />
        )}
      </div>
      <div className="lab-actions">
        <button
          className="btn primary"
          disabled={reduced}
          onClick={() => change(running ? 'Stopped' : 'Scanning')}
        >
          {reduced ? 'Manual view' : running ? 'Stop scan' : 'Run scan'}
        </button>
      </div>
      <Slider
        label="Inspect contour"
        value={slice}
        min={0}
        max={100}
        suffix="%"
        set={(n) => {
          setSlice(n)
          change('Manual')
        }}
      />
      <small>
        Run one decorative sweep or move the contour slowly by hand. The effect makes no physical
        measurements.
      </small>
    </div>
  )
}
