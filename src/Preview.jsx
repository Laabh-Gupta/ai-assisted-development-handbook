import { lazy, Suspense, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  Maximize2,
  Monitor,
  Smartphone,
  RotateCcw,
  MousePointerClick,
  Download,
} from 'lucide-react'
import { pageURL } from './book'
import { CloseButton, Dialog, IconButton } from './shared'
import { demos, simulations } from './demos/catalog'
import './styles/preview.css'

const Demo = lazy(() => import('./demos/Demo'))

// One viewport observer serves the whole gallery, including newly filtered cards.
const onVisibility = new WeakMap()
let galleryObserver
function observePoster(element, setNearby) {
  galleryObserver ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) onVisibility.get(entry.target)?.(entry.isIntersecting)
    },
    { rootMargin: '520px 0px' },
  )
  onVisibility.set(element, setNearby)
  galleryObserver.observe(element)
  return () => {
    galleryObserver.unobserve(element)
    onVisibility.delete(element)
  }
}

// A still, non-interactive view of the component, with the first few cards ready immediately.
// It stays out of the tab order and never intercepts a click on the article link.
export function ExamplePoster({ id, eager }) {
  const frame = useRef(null)
  const sample = useRef(null)
  const [nearby, setNearby] = useState(false)
  const visible = eager || nearby
  useLayoutEffect(() => {
    if (eager) return
    return observePoster(frame.current, setNearby)
  }, [eager])
  useLayoutEffect(() => {
    if (!visible) return
    const container = frame.current
    const inner = sample.current
    const fit = () => {
      const ratio = Math.min(
        container.clientWidth / inner.clientWidth,
        container.clientHeight / inner.clientHeight,
      )
      inner.style.setProperty('--scale', String(ratio))
    }
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(container)
    observer.observe(inner)
    return () => observer.disconnect()
  }, [visible])
  return (
    <div className="example-poster" ref={frame} inert aria-hidden="true">
      {visible && (
        <div className="preview-device" ref={sample}>
          <Suspense fallback={null}>
            <Demo id={id} />
          </Suspense>
        </div>
      )}
    </div>
  )
}

// The same mounted example travels between the page and the native dialog.
// This keeps form input, animation state and the current step when expanding.
export default function Preview({ item, close }) {
  const [open, setOpen] = useState(false)
  const [phone, setPhone] = useState(false)
  const [version, restart] = useState(0)
  const [stage] = useState(() => document.createElement('div'))
  const page = useRef(null)
  const dialog = useRef(null)
  const expanded = Boolean(close) || open
  const name = simulations.has(item.id) ? 'Local simulation' : 'Live preview'
  const instruction = demos[item.id]
  const dismiss = close || (() => setOpen(false))

  useLayoutEffect(() => {
    const destination = expanded ? dialog.current : page.current
    destination.appendChild(stage)
    if (!expanded) page.current.style.height = ''
    return () => stage.remove()
  }, [expanded, stage])

  function expand() {
    page.current.style.height = page.current.getBoundingClientRect().height + 'px'
    setOpen(true)
  }

  const tools = (
    <div className="preview-tools">
      <div className="preview-sizes" role="group" aria-label="Preview width">
        <IconButton
          label="Full width"
          title="Full width"
          aria-pressed={!phone}
          onClick={() => setPhone(false)}
        >
          <Monitor size={16} />
        </IconButton>
        <IconButton
          label="Phone width"
          title="Phone width"
          aria-pressed={phone}
          onClick={() => setPhone(true)}
        >
          <Smartphone size={16} />
        </IconButton>
      </div>
      <IconButton label="Reset preview" title="Reset preview" onClick={() => restart((n) => n + 1)}>
        <RotateCcw size={16} />
      </IconButton>
    </div>
  )
  const download = (
    <a
      className="download-example"
      href={'./examples/' + item.id + '.zip'}
      download={item.id + '.zip'}
      title="Download the React example, styles and setup instructions"
    >
      <Download size={15} aria-hidden="true" />
      Download example<span aria-hidden="true">ZIP</span>
    </a>
  )
  const hint = (
    <div className="preview-hint">
      <MousePointerClick size={17} aria-hidden="true" />
      <span>{instruction}</span>
    </div>
  )

  return (
    <>
      {!close && (
        <section className="preview-window" aria-label={item.title + ' interactive example'}>
          <div className="preview-bar">
            <strong className="preview-name">{name}</strong>
            {!expanded && tools}
            <button
              className="expand-preview"
              type="button"
              title="Expand preview"
              aria-label={'Expand preview for ' + item.title}
              onClick={expand}
            >
              <Maximize2 size={15} />
              <span>Expand</span>
            </button>
          </div>
          <div className="preview-bed" ref={page} />
          <div className="preview-bottom">
            {hint}
            {download}
          </div>
        </section>
      )}
      {expanded &&
        createPortal(
          <Dialog label={item.title + ' example'} close={dismiss} className="demo-modal">
            <div className="preview-window" data-ink={item.chapter}>
              <div className="preview-bar">
                <div className="preview-title">
                  <span className="preview-name">{name}</span>
                  <h2>{item.title}</h2>
                </div>
                {tools}
                <CloseButton onClick={dismiss} />
              </div>
              <div className="preview-bed" ref={dialog} />
              <div className="preview-bottom">
                {hint}
                {download}
                {close && (
                  <a href={pageURL(item)} onClick={dismiss}>
                    Read {item.code ? 'rule' : 'skill'} →
                  </a>
                )}
              </div>
            </div>
          </Dialog>,
          document.body,
        )}
      {createPortal(
        <div className={'preview-device' + (phone ? ' phone' : '')}>
          <Suspense
            fallback={
              <p className="loading" role="status">
                Opening example…
              </p>
            }
          >
            <Demo key={version} id={item.id} />
          </Suspense>
        </div>,
        stage,
      )}
    </>
  )
}
