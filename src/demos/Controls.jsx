import { useEffect, useState } from 'react'
import { RotateCcw } from 'lucide-react'

export function useReducedMotion() {
  const [reduce, setReduce] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduce(mq.matches)
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  return reduce
}
export function Options({ label, values, selected, choose }) {
  return (
    <div className="switcher" aria-label={label} role="group">
      {values.map((value) => (
        <button key={value} aria-pressed={selected === value} onClick={() => choose(value)}>
          {value}
        </button>
      ))}
    </div>
  )
}
export function Slider({
  label,
  value,
  set,
  min = 0,
  max = 100,
  step = 1,
  suffix = '',
  disabled = false,
}) {
  return (
    <label className="slider">
      <span>
        {label}{' '}
        <b>
          {value}
          {suffix}
        </b>
      </span>
      <input
        type="range"
        aria-label={label}
        disabled={disabled}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => set(+e.target.value)}
      />
    </label>
  )
}
export function Toggle({ checked, set, children, disabled = false }) {
  return (
    <label className="toggle">
      <input
        type="checkbox"
        disabled={disabled}
        checked={checked}
        onChange={(e) => set(e.target.checked)}
      />
      {children}
    </label>
  )
}
export function Reset({ reset }) {
  return (
    <button className="btn" onClick={reset}>
      <RotateCcw size={15} />
      Reset
    </button>
  )
}
export function Notice({ children, bad = false }) {
  return (
    <p className={bad ? 'lab-notice bad' : 'lab-notice'} role="status">
      {children}
    </p>
  )
}
export function Camera({ className }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      viewBox="0 0 200 130"
      stroke="currentColor"
      fill="var(--sheet)"
      strokeWidth="2.3"
      strokeLinejoin="round"
    >
      <rect x="38" y="21" width="27" height="12" rx="3" />
      <path d="M27 29H70L82 12h40l13 17h38q8 0 8 9v69q0 9-9 9H27q-9 0-9-9V38q0-9 9-9Z" />
      <rect x="18" y="47" width="163" height="54" fill="currentColor" />
      <rect x="143" y="34" width="22" height="8" rx="1" />
      {[42, 36, 27, 21, 13].map((r, i) => (
        <circle key={r} cx="101" cy="72" r={r} fill={i % 2 ? 'currentColor' : 'var(--sheet)'} />
      ))}
      <circle cx="97" cy="68" r="6" fill="currentColor" />
      <circle cx="90" cy="62" r="3" stroke="none" />
      <path d="M30 51v46m5-46v46m5-46v46m5-46v46m5-46v46" stroke="var(--sheet)" strokeWidth="1" />
    </svg>
  )
}
export function Owl({ size = 84 }) {
  return (
    <svg
      role="img"
      aria-label="Indigo, the owl"
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
    >
      <circle cx="48" cy="48" r="47" fill="#c7d9ff" />
      <path d="M18 15L34 24Q48 18 62 24L78 15V55Q78 85 48 85T18 55Z" fill="#254ab5" />
      <ellipse cx="48" cy="63" rx="21" ry="22" fill="#abc9ff" />
      {[34, 62].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="44" r="15" fill="#fffbf1" />
          <circle cx={cx} cy="44" r="6" fill="#101632" />
          <circle cx={cx + 2} cy="42" r="2" fill="white" />
        </g>
      ))}
      <path d="M40 54l8-5 8 5-8 9Z" fill="#e98c28" />
      <path d="M38 70l4 3 4-3m4 0 4 3 4-3" stroke="#254ab5" strokeWidth="2" />
    </svg>
  )
}
