import { useId, useEffect, useState, useRef } from 'react'
import { ArrowRight, Play, Pause } from 'lucide-react'
import ChapterArt from '../ChapterArt'
import { Slider, Notice, Owl, Toggle, useReducedMotion } from './Controls'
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
export function Avatar({ id }) {
  const panel = useId()
  const portrait = id === 'illustrated-avatar'
  const floating = id === 'floating-avatar'
  const [size, setSize] = useState(104)
  const [mono, change] = useState(false)
  const [focus, typing] = useState(false)
  const [open, expand] = useState(false)
  const reduced = useReducedMotion()
  const group = useRef()
  if (portrait)
    return (
      <>
        <div className="sample portrait" style={{ filter: mono ? 'grayscale(1)' : 'none' }}>
          <Owl size={size} />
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
  if (floating)
    return (
      <div className="sample">
        <div className="lab-between">
          <div className={open && !focus ? 'float-owl' : ''}>
            <Owl size={72} />
          </div>
          <button className="btn" disabled={reduced} onClick={() => expand(!open)}>
            {reduced ? 'Reduced motion enabled' : open ? 'Stop motion' : 'Start motion'}
          </button>
        </div>
        <label>
          Reading notes
          <textarea
            rows="3"
            placeholder="Focus here to pause the guide…"
            onFocus={() => typing(true)}
            onBlur={() => typing(false)}
          />
        </label>
        <Notice>
          {reduced || !open ? 'Still' : focus ? 'Paused while editing' : 'Guide in motion'}
        </Notice>
      </div>
    )
  return (
    <div
      ref={group}
      className="sample"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          e.preventDefault()
          expand(false)
          group.current.querySelector('button').focus()
        }
      }}
    >
      <div className="lab-row">
        <Magnet
          aria-controls={panel}
          aria-expanded={open}
          aria-label="Guide preferences"
          onClick={() => expand(!open)}
        >
          <Owl size={76} />
        </Magnet>
        <div>
          <b>Indigo</b>
          <small>Choose the owl to open preferences</small>
        </div>
      </div>
      <div id={panel} hidden={!open}>
        <Toggle checked={mono} set={change}>
          Show reading tips
        </Toggle>
        {mono && <Notice>Tip · Press / to open handbook search after closing this example.</Notice>}
      </div>
    </div>
  )
}
