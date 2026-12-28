import { useEffect, useState, useRef } from 'react'
import { RotateCcw, ChevronLeft, ChevronRight, ScanLine } from 'lucide-react'
import { Notice, Options, useReducedMotion, Toggle } from './Controls'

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
export function Model({ id }) {
  const display = id === 'display-modes',
    fallback = id === 'static-fallback-and-motion-preferences',
    scan = id === 'lime-scanning-animation'
  const [mode, setMode] = useState(scan ? 'Wireframe' : 'Solid')
  const [angle, rotate] = useState(15)
  const [auto, toggle] = useState(false)
  const [staticMode, force] = useState(false)
  const [sweeps, sweep] = useState(0)
  const drag = useRef(null)
  const reduced = useReducedMotion()
  const still = reduced || staticMode
  useEffect(() => {
    if (!auto || still) return
    const frame = setInterval(() => rotate((old) => (old + 3) % 360), 80)
    return () => clearInterval(frame)
  }, [auto, still])
  const turnBy = (degrees) => {
    toggle(false)
    rotate((deg) => (deg + degrees + 360) % 360)
  }
  return (
    <>
      {display && (
        <Options
          label="Display mode"
          values={['Solid', 'Wireframe', 'Points']}
          selected={mode}
          choose={setMode}
        />
      )}
      <div className="sample">
        <div className="lab-between">
          <strong>Torus study</strong>
          <small>
            {mode} · {angle}°
          </small>
        </div>
        <div
          className="model"
          role="slider"
          tabIndex="0"
          aria-label="Horizontal rotation"
          aria-valuemin={0}
          aria-valuemax={359}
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
            toggle(false)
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
          <Shape angle={angle} mode={mode} />
          {scan && sweeps > 0 && !still && (
            <span aria-hidden="true" key={sweeps} className="scan-band" />
          )}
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
      {scan && (
        <button className="btn primary" disabled={reduced} onClick={() => sweep(sweeps + 1)}>
          <ScanLine size={16} />
          Run scan
        </button>
      )}
      {fallback && (
        <>
          <Toggle checked={staticMode} set={force}>
            Simulate static fallback
          </Toggle>
          <button className="btn" disabled={still} onClick={() => toggle(!auto)}>
            {auto && !still ? 'Pause rotation' : 'Play rotation'}
          </button>
        </>
      )}
      {still && (
        <Notice>
          {reduced ? 'Reduced motion is enabled.' : 'Static view.'} Rotate by hand to inspect the
          central opening and curved outer edge.
        </Notice>
      )}
    </>
  )
}
