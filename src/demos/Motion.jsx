import { useId, useEffect, useState, useRef } from 'react'
import { ArrowRight, Play, Pause } from 'lucide-react'
import ChapterArt from '../ChapterArt'
import { Slider, Notice, Owl, Toggle, Options, useReducedMotion } from './Controls'
export function ParticleField() {
  const [running, play] = useState(false)
  const [density, setDensity] = useState(75)
  const reduced = useReducedMotion()
  const canvas = useRef(null)
  useEffect(() => {
    const element = canvas.current
    const ctx = element.getContext('2d')
    const particles = Array.from({ length: density }, (_, i) => ({
      x: (i * 67) % 620,
      y: (i * i * 53) % 245,
    }))
    let request
    function draw(t = 0) {
      ctx.clearRect(0, 0, 600, 240)
      for (const [i, p] of particles.entries()) {
        const angle = Math.sin(p.x / 90 + t / 1700) + Math.cos(p.y / 68 + t / 1350)
        p.x = (600 + p.x + Math.cos(angle * 2) * 0.8) % 600
        p.y = (240 + p.y + Math.sin(angle * 2) * 0.8) % 240
        ctx.fillStyle = '#bdd2ff'
        ctx.beginPath()
        ctx.arc(p.x, p.y, 2, 0, 2 * Math.PI)
        ctx.fill()
        for (let j = i + 1; j < density; j++) {
          const other = particles[j]
          const distance = Math.hypot(other.x - p.x, other.y - p.y)
          if (distance < 72) {
            ctx.strokeStyle = 'rgba(115,166,255,' + (1 - distance / 72) * 0.95 + ')'
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(other.x, other.y)
            ctx.stroke()
          }
        }
      }
      if (running && !reduced) request = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(request)
  }, [running, reduced, density])
  return (
    <>
      <div className="particles">
        <canvas aria-hidden="true" width="600" height="240" ref={canvas} />
        <h3>Systems Week</h3>
      </div>
      <Slider label="Particle count" value={density} set={setDensity} min={18} max={140} />
      <button className="btn primary" disabled={reduced} onClick={() => play(!running)}>
        {running ? <Pause size={15} /> : <Play size={15} />}
        {reduced ? 'Reduced motion enabled' : running ? 'Pause' : 'Play animation'}
      </button>
    </>
  )
}
export function LetterReveal() {
  const title = 'Code Assembly'
  const reduced = useReducedMotion()
  const [pass, replay] = useState(0)
  const [text, setText] = useState(title)
  useEffect(() => {
    if (!pass || reduced) {
      setText(title)
      return
    }
    let frame = 0
    const symbols = 'ABCDEFGHIJKLYZ!()*/{}'
    const timer = setInterval(() => {
      frame++
      setText(
        [...title]
          .map((letter, i) =>
            letter === ' ' || frame > i * 2
              ? letter
              : symbols[Math.floor(Math.random() * symbols.length)],
          )
          .join(''),
      )
      if (frame > title.length * 2) clearInterval(timer)
    }, 48)
    return () => clearInterval(timer)
  }, [pass, reduced])
  return (
    <>
      <div className="letter-reveal">
        {pass > 0 && (
          <div key={pass} aria-hidden="true">
            {Array.from({ length: 20 }, (_, i) => (
              <i key={i} style={{ left: 5 * i + '%', animationDelay: ((i * 31) % 450) + 'ms' }}>
                {'X+Q/*Z'[i % 6]}
              </i>
            ))}
          </div>
        )}
        <h3 aria-label={title}>
          <span aria-hidden="true">{text}</span>
        </h3>
      </div>
      <button className="btn primary" disabled={reduced} onClick={() => replay(pass + 1)}>
        {reduced ? 'Reduced motion enabled' : 'Replay reveal'}
      </button>
    </>
  )
}
function Magnet({ children, ...props }) {
  const reduced = useReducedMotion()
  return (
    <button
      {...props}
      className="magnet"
      onPointerMove={(e) => {
        if (e.pointerType === 'touch' || reduced) return
        const bounds = e.currentTarget.getBoundingClientRect()
        const x = (e.clientX - bounds.left - bounds.width / 2) * 0.3,
          y = (e.clientY - bounds.top - bounds.height / 2) * 0.3
        e.currentTarget.style.setProperty('--move', 'translate(' + x + 'px,' + y + 'px)')
      }}
      onPointerLeave={(e) => e.currentTarget.style.removeProperty('--move')}
    >
      <span>{children}</span>
    </button>
  )
}
export function MagneticArrow() {
  const [index, select] = useState(0)
  const ids = ['ui-design', 'frontend', 'ai']
  return (
    <div className="sample magnet-card" data-ink={ids[index]}>
      <ChapterArt id={ids[index]} />
      <div>
        <small>Plate {index + 1} / 3</small>
        <strong>{['Interface', 'Frontend', 'Network'][index]}</strong>
      </div>
      <Magnet aria-label="Next plate" onClick={() => select((index + 1) % 3)}>
        <ArrowRight size={25} />
      </Magnet>
    </div>
  )
}
export function Avatar() {
  const [size, setSize] = useState(92)
  const [mono, change] = useState(false)
  return (
    <>
      <div className="sample portrait" style={{ filter: mono ? 'grayscale(1)' : 'none' }}>
        <div className="lab-between">
          <b>Indigo · Owl study</b>
          <small>{mono ? 'Monochrome' : 'Full colour'}</small>
        </div>
        <div className="identity-size">
          <Owl size={size} />
        </div>
        <div className="lab-between">
          <span className="lab-row">
            <Owl size={24} /> 24 px
          </span>
          <span className="lab-row">
            <Owl size={40} /> 40 px
          </span>
        </div>
      </div>
      <Slider
        label="Avatar size"
        min={24}
        max={160}
        step={4}
        suffix=" px"
        value={size}
        set={setSize}
      />
      <Toggle checked={mono} set={change}>
        Monochrome
      </Toggle>
    </>
  )
}

export function HoverGuide() {
  const reduced = useReducedMotion()
  const [enabled, enable] = useState(false),
    [editing, focus] = useState(false)
  const active = enabled && !reduced
  return (
    <div className="sample">
      <div className="lab-between">
        <b>Field journal</b>
        <small>Chapter 02 · Looking closer</small>
      </div>
      <div className="journal-helper">
        <svg
          viewBox="0 0 110 100"
          width={102}
          height={94}
          aria-label="A paper bird floating over a field"
          role="img"
        >
          <ellipse cx="55" cy="90" rx="34" ry="5" fill="currentColor" opacity=".1" />
          <g
            className={active ? 'float-guide' : ''}
            style={{ animationPlayState: editing ? 'paused' : 'running' }}
          >
            <path d="M6 55 76 17 56 72 38 62 19 72Z" fill="#397373" />
            <path d="M18 58 9 26 55 50 85 33 103 42 89 45 63 68Z" fill="#eca043" />
            <path d="M14 19 71 57 42 64Z" fill="#e36845" />
            <path d="M43 65 72 55 58 75Z" fill="#b44932" />
            <path d="M55 50 95 41 71 57Z" fill="#ffd687" />
            <circle cx="86" cy="39" r="2.8" fill="#20252b" />
          </g>
        </svg>
        <div>
          <b>What caught your eye?</b>
          <p>Write one detail from the page. Your guide settles as you write.</p>
        </div>
      </div>
      <label>
        Reading notes
        <textarea
          rows="3"
          placeholder="Focus to pause the bird…"
          maxLength={180}
          onFocus={() => focus(true)}
          onBlur={() => focus(false)}
        />
      </label>
      <div className="lab-between">
        <button className="btn" disabled={reduced} onClick={() => enable((v) => !v)}>
          {reduced ? 'Reduced motion enabled' : enabled ? 'Stop motion' : 'Start motion'}
        </button>
        <small role="status">
          {!active ? 'Still' : editing ? 'Paused while editing' : 'Guide in motion'}
        </small>
      </div>
    </div>
  )
}

function Portrait() {
  return (
    <svg viewBox="0 0 100 100" width="78" height="78" aria-hidden="true">
      <circle cx="50" cy="50" r="49" fill="#bde6db" />
      <path d="M19 67Q9 18 41 13Q82 6 82 60L83 71 55 79Z" fill="#283445" />
      <path d="M14 83Q31 61 55 62Q77 63 87 81A49 49 0 0 1 14 83Z" fill="#3855aa" />
      <path d="M40 49H61V68Q50 80 40 68Z" fill="#d88968" />
      <path d="M29 40Q43 42 56 25L71 41Q73 66 52 66Q30 65 29 40Z" fill="#f4ae82" />
      <g fill="none" stroke="#202a3a" strokeWidth="2">
        <circle cx="40" cy="46" r="7" />
        <circle cx="61" cy="46" r="7" />
        <path d="M47 46H54M47 56q4 4 9 0" />
      </g>
      <circle cx="41" cy="46" r="1.7" fill="#202a3a" />
      <circle cx="60" cy="46" r="1.7" fill="#202a3a" />
      <path d="M20 28Q51 -13 82 28Q49 13 20 28" fill="#ad4c3d" />
    </svg>
  )
}
export function Preferences() {
  const panel = useId()
  const [open, expand] = useState(false),
    [tips, setTips] = useState(true)
  const [layout, choose] = useState('Roomy'),
    group = useRef(null)
  return (
    <div
      className="sample profile-study"
      ref={group}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          e.preventDefault()
          e.stopPropagation()
          expand(false)
          group.current.querySelector('button').focus()
        }
      }}
    >
      <div className="lab-row">
        <Magnet
          aria-label="Reader preferences"
          aria-expanded={open}
          aria-controls={panel}
          onClick={() => expand((v) => !v)}
        >
          <Portrait />
        </Magnet>
        <div>
          <b>Mira Reed</b>
          <small>Open the portrait to change reading preferences.</small>
        </div>
      </div>
      <div id={panel} hidden={!open}>
        <div className="profile-options">
          <Options
            label="Spacing"
            values={['Roomy', 'Compact']}
            selected={layout}
            choose={choose}
          />
          <Toggle checked={tips} set={setTips}>
            Show reading tips
          </Toggle>
        </div>
      </div>
      <div className="profile-lines" style={{ gap: layout === 'Roomy' ? 17 : 5 }}>
        <small>Saved chapters</small>
        <b>01 · UI Design</b>
        <b>03 · Frontend &amp; Motion</b>
        {tips && <small>Tip · Press / to open search after closing this example.</small>}
      </div>
    </div>
  )
}
