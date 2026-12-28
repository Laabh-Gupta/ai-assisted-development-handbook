import {
  lazy,
  Suspense,
  useState,
  useRef,
  useContext,
  createContext,
  useEffect,
  useLayoutEffect,
} from 'react'
import {
  ArrowUpRight,
  Bookmark,
  Check,
  ChevronRight,
  Copy,
  Play,
  X,
  Link2,
  RotateCcw,
} from 'lucide-react'
import { chapterURL, chapterById, byId, pageURL, repoURL } from './book'
import { starterFile } from './starterFile'
import { demos } from './demos/catalog'

export const ReaderContext = createContext(null)
export const useReader = () => useContext(ReaderContext)
export function useStored(key, initial) {
  const storageKey = 'handbook:' + key
  const [value, setValue] = useState(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(storageKey))
      if (Array.isArray(initial))
        return Array.isArray(raw)
          ? [...new Set(raw.filter((id) => typeof id === 'string' && Object.hasOwn(byId, id)))]
          : initial
      return typeof raw === typeof initial ? raw : initial
    } catch {
      return initial
    }
  })
  const [persistent, setPersistent] = useState(true)
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(value))
    } catch {
      setPersistent(false)
    }
  }, [storageKey, value])
  return [value, setValue, persistent]
}
export const toggleId = (list, id) =>
  list.includes(id) ? list.filter((key) => key !== id) : [id, ...list]
export function IconButton({ label, className = '', children, ...props }) {
  return (
    <button
      type="button"
      className={'icon-btn ' + className}
      title={label}
      aria-label={label}
      {...props}
    >
      {children}
    </button>
  )
}
export function Save({ item, withText = false }) {
  const { saved, setSaved } = useReader()
  const on = saved.includes(item.id)
  const label = withText
    ? (on ? 'Saved · Remove bookmark for ' : 'Save ') + item.title
    : (on ? 'Remove bookmark for ' : 'Bookmark ') + item.title
  return (
    <button
      className={(withText ? 'btn quiet' : 'icon-btn') + (on ? ' selected' : '')}
      aria-label={label}
      title={label}
      aria-pressed={on}
      onClick={() => setSaved((old) => toggleId(old, item.id))}
    >
      <Bookmark size={18} fill={on ? 'currentColor' : 'none'} />
      {withText && (on ? 'Saved' : 'Save')}
    </button>
  )
}
export function MarkRead({ item }) {
  const { read, setRead } = useReader()
  const done = read.includes(item.id)
  return (
    <button
      className={'btn ' + (done ? 'read-btn' : 'primary')}
      aria-pressed={done}
      onClick={() => setRead((old) => toggleId(old, item.id))}
    >
      <Check size={17} />
      {done ? 'Read' : 'Mark as read'}
    </button>
  )
}
export function Crumbs({ chapter, leaf, library }) {
  return (
    <nav aria-label="Breadcrumb" className="crumbs">
      <a href="#/">Contents</a>
      <ChevronRight size={14} />
      {chapter && (
        <>
          <a href={chapterURL(chapter.id)}>{chapter.title}</a>
          <ChevronRight size={14} />
        </>
      )}
      {library && (
        <>
          <a href="#/examples">Examples</a>
          <ChevronRight size={14} />
        </>
      )}
      <span aria-current="page">{leaf}</span>
    </nav>
  )
}
export function DemoButton({ item, primary = false }) {
  const { openDemo } = useReader()
  if (!demos[item.id]) return null
  return (
    <button
      className={primary ? 'btn primary' : 'btn demo-trigger'}
      aria-label={'Try example for ' + item.title}
      onClick={() => openDemo(item)}
    >
      <Play size={14} fill="currentColor" strokeWidth={1.2} />
      Try example
    </button>
  )
}
export function Inline({ children }) {
  return String(children)
    .split('`')
    .map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part))
}
export function External({ link }) {
  return (
    <a href={link.url} target="_blank" rel="noopener noreferrer" className="external">
      {link.name}
      <ArrowUpRight size={15} />
    </a>
  )
}
export function Dialog({ label, close, children, className = '' }) {
  const dialog = useRef(null)
  useLayoutEffect(() => {
    const el = dialog.current
    el.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    el.querySelector('[data-initial]')?.focus()
    return () => {
      document.body.style.overflow = previous
      el.close()
    }
  }, [])
  return (
    <dialog
      className={className}
      ref={dialog}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === dialog.current) close()
      }}
    >
      <div className="dialog-content">{children}</div>
    </dialog>
  )
}
export const CloseButton = ({ onClick }) => (
  <IconButton label="Close" onClick={onClick}>
    <X size={21} />
  </IconButton>
)
export function CopyButton({ text, link = false, kind = 'prompt', primary = false }) {
  const label = link ? 'link' : kind
  const [state, setState] = useState('idle')
  const timeout = useRef()
  useEffect(() => {
    setState('idle')
    return () => clearTimeout(timeout.current)
  }, [text])
  async function copy() {
    const value = link ? window.location.href : text
    try {
      await navigator.clipboard.writeText(value)
      setState('copied')
      clearTimeout(timeout.current)
      timeout.current = setTimeout(() => setState('idle'), 2200)
    } catch {
      setState('manual')
    }
  }
  const copied = state === 'copied'
  return (
    <>
      <button
        type="button"
        className={'btn ' + (link ? 'quiet' : primary ? 'primary' : 'small-btn')}
        onClick={copy}
        aria-live="polite"
      >
        {copied ? <Check size={16} /> : link ? <Link2 size={17} /> : <Copy size={15} />}
        {copied ? 'Copied' : 'Copy ' + label}
      </button>
      {state === 'manual' && (
        <Dialog label="Copy manually" close={() => setState('idle')} className="manual-copy">
          <div className="modal-bar">
            <strong>Select and copy the {label}</strong>
            <CloseButton onClick={() => setState('idle')} />
          </div>
          <textarea
            data-initial
            readOnly
            rows={link ? 2 : 8}
            aria-label="Text to copy"
            onFocus={(e) => e.target.select()}
            value={link ? window.location.href : text}
          />
        </Dialog>
      )}
    </>
  )
}

const starterSources = import.meta.glob(
  ['../ReadMe stuff/starters/*.md', '!../ReadMe stuff/starters/README.md'],
  { query: '?raw', import: 'default' },
)

// Fetch the panel and the selected section together. A failed request should
// leave the rest of the article, the live example and the source link usable.
function promptPanel(file, load) {
  return lazy(async () => {
    try {
      const [{ makePromptPanel }, markdown] = await Promise.all([import('./ProjectPrompt'), load()])
      return { default: makePromptPanel(file, markdown) }
    } catch {
      return {
        default: function Unavailable() {
          return (
            <section className="prompt" aria-label="Example unavailable">
              <p role="status">
                The commands and code couldn’t load. Reload this page or open the example on GitHub.
              </p>
              <External
                link={{
                  name: 'Open the example file',
                  url: repoURL + '/blob/main/ReadMe%20stuff/starters/' + file,
                }}
              />
            </section>
          )
        },
      }
    }
  })
}
const panels = new Map(
  Object.entries(starterSources).map(([path, load]) => {
    const file = path.split('/').at(-1)
    return [file, promptPanel(file, load)]
  }),
)

export function Prompt({ item, companion }) {
  const ProjectPrompt = panels.get(starterFile(item))
  return (
    <div id="use-in-project" tabIndex={-1}>
      <Suspense fallback={<p role="status">Loading commands and prompt…</p>}>
        <ProjectPrompt key={item.id} item={item} companion={companion} />
      </Suspense>
    </div>
  )
}
export function ReadingLink({ item }) {
  return (
    <a href={pageURL(item)} className="reading-link">
      <span>
        <small className="mono">
          {item.code || chapterById[item.chapter]?.title || 'Walkthrough'}
        </small>
        {item.title}
      </span>
      <ChevronRight size={17} />
    </a>
  )
}
export function Blank({ heading, children, onReset }) {
  return (
    <div className="blank">
      <h2>{heading}</h2>
      <p>{children}</p>
      {onReset ? (
        <button className="btn" onClick={onReset}>
          <RotateCcw size={15} />
          Clear filters
        </button>
      ) : (
        <a className="btn primary" href="#/">
          Browse chapters
        </a>
      )}
    </div>
  )
}
