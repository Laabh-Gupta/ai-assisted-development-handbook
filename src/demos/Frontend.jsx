import { useId, useState, useRef } from 'react'
import { Minus, Plus, SlidersHorizontal } from 'lucide-react'
import { Slider, Options, Notice, Reset } from './Controls'
import ChapterArt from '../ChapterArt'

export function Gallery() {
  const [width, resize] = useState(100)
  const [count, show] = useState(3)
  return (
    <>
      <Slider label="Gallery width" value={width} set={resize} min={40} max={100} suffix="%" />
      <div className="sample grid-preview" style={{ width: width + '%' }}>
        {['UI Design', 'Backend', 'Data', 'Tools', 'Release', 'Motion']
          .slice(0, count)
          .map((label, i) => (
            <div
              key={label}
              data-ink={['ui-design', 'backend', 'ai', 'tools', 'deployment', 'frontend'][i]}
            >
              <ChapterArt
                id={['ui-design', 'backend', 'ai', 'tools', 'deployment', 'frontend'][i]}
              />
              {label}
            </div>
          ))}
      </div>
      <Slider label="Items" value={count} set={show} min={1} max={6} />
      <code>repeat(auto-fit, minmax(min(100%, 128px), 1fr))</code>
    </>
  )
}
export function Basket() {
  const [counts, change] = useState([1, 2])
  const prices = [18, 3]
  function adjust(i, n) {
    change((previous) => previous.map((count, j) => (j === i ? count + n : count)))
  }
  return (
    <div className="sample">
      <strong>Bookshop basket</strong>
      {['Notebook', 'Pencil'].map((name, i) => (
        <div className="lab-between" key={name}>
          <div>
            <b>{name}</b>
            <small>${prices[i]} each</small>
          </div>
          <div className="lab-row">
            <button
              className="btn"
              disabled={!counts[i]}
              aria-label={'Remove one ' + name}
              onClick={() => adjust(i, -1)}
            >
              <Minus size={15} />
            </button>
            <span>{counts[i]}</span>
            <button className="btn" aria-label={'Add one ' + name} onClick={() => adjust(i, 1)}>
              <Plus size={15} />
            </button>
            <b className="money">${prices[i] * counts[i]}</b>
          </div>
        </div>
      ))}
      <div className="lab-between">
        <Reset reset={() => change([1, 2])} />
        <strong role="status">Subtotal ${counts.reduce((n, c, i) => n + c * prices[i], 0)}</strong>
      </div>
    </div>
  )
}
export function Easing() {
  const panel = useId()
  const [duration, setDuration] = useState('180 ms')
  const [open, toggle] = useState(false)
  const [filter, setFilter] = useState('All')
  const button = useRef()
  function close() {
    toggle(false)
    button.current.focus()
  }
  return (
    <>
      <Options
        label="Duration"
        values={['180 ms', '800 ms']}
        selected={duration}
        choose={setDuration}
      />
      <div
        className="sample easing"
        style={{ '--duration': duration.replace(' ', '') }}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && open) {
            e.preventDefault()
            close()
          }
        }}
      >
        <div className="lab-between">
          <b>Reading list</b>
          <button
            className="btn"
            ref={button}
            aria-controls={panel}
            aria-expanded={open}
            onClick={() => toggle(!open)}
          >
            <SlidersHorizontal size={14} />
            Filters
          </button>
        </div>
        <div id={panel} className={'book-filters ' + (open ? 'expanded' : '')} inert={!open}>
          <div>
            <Options
              label="Book status"
              values={['All', 'Read', 'Unread']}
              selected={filter}
              choose={setFilter}
            />
            <button className="btn" onClick={close}>
              Done
            </button>
          </div>
        </div>
        {['Colour systems', 'Type in print', 'Field notes'].map(
          (name, i) =>
            (filter === 'All' || filter === (i === 0 ? 'Read' : 'Unread')) && (
              <div className="lab-between" key={name}>
                {name}
                <small>{i === 0 ? 'Read' : 'Unread'}</small>
              </div>
            ),
        )}
      </div>
    </>
  )
}
export function HeroChoices() {
  const [concept, setConcept] = useState('Network')
  return (
    <>
      <Options
        label="Hosting illustration"
        values={['Network', 'Servers', 'Dashboard']}
        selected={concept}
        choose={setConcept}
      />
      <div className="sample lab-between hero-concept">
        <div>
          <small>Orchard Hosting</small>
          <h3>Host your first app.</h3>
          <p>Managed hosting from £5 per month.</p>
        </div>
        <ChapterArt id={{ Network: 'ai', Servers: 'backend', Dashboard: 'ui-design' }[concept]} />
      </div>
      <Notice>Which image makes the service easiest to identify?</Notice>
    </>
  )
}
