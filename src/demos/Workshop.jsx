import { use, useId, useState } from 'react'
import { ArrowRight, Check, RefreshCcw, Undo2 } from 'lucide-react'
import { loadExercise } from './workshops/load'
import { changeSummary, variationValues } from './workshops/variation'
import { Slider, Toggle, Options } from './Controls'
import { Exhibit } from './workshops/Exhibit'
import './workshops/workshop.css'
import './workshops/scene.css'

function Input({ field, value, change }) {
  if (field.kind === 'range') return <Slider {...field} value={value} set={change} />
  if (field.kind === 'flag')
    return (
      <Toggle checked={value} set={change}>
        {field.label}
      </Toggle>
    )
  if (field.kind === 'text')
    return (
      <label className="work-text">
        {field.label}
        <input
          value={value}
          onChange={(event) => change(event.target.value)}
          autoComplete="off"
          maxLength={96}
          spellCheck={false}
        />
      </label>
    )
  return field.choices.join('').length > 31 || field.choices.length > 4 ? (
    <label className="work-text">
      {field.label}
      <select value={value} onChange={(event) => change(event.target.value)}>
        {field.choices.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  ) : (
    <div className="work-choice">
      <span>{field.label}</span>
      <Options label={field.label} values={field.choices} selected={value} choose={change} />
    </div>
  )
}

function Inputs({ fields, values, set }) {
  return (
    <div className="work-controls">
      {fields.map((field, i) => (
        <Input key={field.label} field={field} value={values[i]} change={(v) => set(i, v)} />
      ))}
    </div>
  )
}

function Example({ lesson }) {
  const { fields, render, live, caption, shade, guide } = lesson
  const uid = useId()
  const [values, change] = useState(() => fields.map((f) => f.initial))
  const alternate = variationValues(lesson)
  const trial = values.every((value, i) => value === alternate[i])
  const contrast = changeSummary(fields, alternate)
  const original = fields.map((f) => f.initial)
  const changed = values.some((val, i) => val !== original[i])
  function set(index, value) {
    change((last) =>
      last.map((v, i) => (i === index ? (typeof value === 'function' ? value(v) : value) : v)),
    )
  }
  function compare() {
    change(trial ? original : alternate)
  }
  const controls = <Inputs fields={fields} values={values} set={set} />
  const panel = (
    <div className="work-surface">
      {live ? (
        <div className="w-scene">{render(values, set, uid)}</div>
      ) : (
        <Exhibit result={render(...values)} />
      )}
    </div>
  )
  return (
    <section
      className={'workshop ' + (live ? 'show-scene' : 'show-model')}
      aria-label={caption + ' exercise'}
      data-shade={shade}
    >
      <div className="work-scenario">
        <span className="work-kicker">{live ? 'In the browser' : 'Worked example'}</span>
        <strong>{caption}</strong>
        {trial && (
          <span className="work-change" aria-live="polite">
            {contrast}
          </span>
        )}
      </div>
      <div className="work-body">
        {live ? panel : controls}
        {live ? controls : panel}
      </div>
      <div className="work-footer">
        <span>
          {changed ? <Check size={14} /> : <ArrowRight size={14} />}
          {guide}
        </span>
        <button
          type="button"
          aria-pressed={trial}
          title={trial ? 'Restore the original inputs' : contrast}
          onClick={compare}
        >
          {trial ? <Undo2 size={15} /> : <RefreshCcw size={15} />}
          {trial ? 'Back to start' : 'Try a variation'}
        </button>
      </div>
    </section>
  )
}

export function Workshop({ id }) {
  const lesson = use(loadExercise(id))
  return <Example key={id} lesson={lesson} />
}
