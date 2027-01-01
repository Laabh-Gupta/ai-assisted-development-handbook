import { StrictMode, Suspense, lazy, memo, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { resolvePage, bookName } from './book'
import { ReaderContext, Blank, useStored } from './shared'
import { Header } from './Header'
import SearchBox from './SearchBox'
import { Home, Footer } from './Home'
import { Chapter, Collection } from './Chapters'
import { Article } from './Article'
import Preview from './Preview'
import './styles/base.css'
import './styles/home.css'
import './styles/reader.css'
import './styles/dialog.css'

const Recipe = lazy(() => import('./Recipe'))
const loading = (
  <p className="loading" role="status">
    Opening page…
  </p>
)

// Opening search or a preview should leave the current page and its cards alone.
const Page = memo(function Page({ page }) {
  switch (page.kind) {
    case 'home':
      return <Home />
    case 'chapter':
      return <Chapter key={page.chapter.id} chapter={page.chapter} />
    case 'recipe':
      return <Recipe key={page.item.id} item={page.item} />
    case 'skill':
    case 'rule':
      return <Article key={page.item.id} item={page.item} chapter={page.chapter} />
    case 'new':
    case 'skills':
    case 'examples':
    case 'bookmarks':
      return <Collection key={page.kind} kind={page.kind} />
    default:
      return (
        <Blank heading="Page not found">
          This page isn’t in the handbook. Try the contents or search by name.
        </Blank>
      )
  }
})

function App() {
  const [route, setRoute] = useState(location.hash)
  const page = useMemo(() => resolvePage(route), [route])
  const [theme, setTheme] = useState(document.documentElement.dataset.theme)
  const [read, setRead, canRead] = useStored('read', [])
  const [saved, setSaved, canSave] = useStored('bookmarks', [])
  const [last, setLast] = useStored('last', '')
  const [search, setSearch] = useState(null)
  const [demo, openDemo] = useState(null)
  const reader = useMemo(
    () => ({ read, setRead, saved, setSaved, last, openDemo, openSearch: setSearch }),
    [read, setRead, saved, setSaved, last, openDemo, setSearch],
  )
  const positions = useRef(new Map())
  const previous = useRef(route)
  const main = useRef(null)
  const closeDemo = () => openDemo(null)
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])
  function chooseTheme(next) {
    setTheme(next)
    try {
      localStorage.setItem('handbook:theme', JSON.stringify(next))
    } catch {
      // Reading modes still work for this visit when browser storage is disabled.
    }
  }
  useLayoutEffect(() => {
    const restore = history.scrollRestoration
    history.scrollRestoration = 'manual'
    const navigate = () => {
      positions.current.set(previous.current, window.scrollY)
      setSearch(null)
      closeDemo()
      setRoute(location.hash)
    }
    const keys = (e) => {
      if (document.querySelector('dialog[open]') || e.defaultPrevented || e.isComposing) return
      const editing = e.target.matches('input,textarea,select,[contenteditable]')
      if (
        (e.key === '/' && !editing) ||
        ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')
      ) {
        e.preventDefault()
        setSearch('')
      }
    }
    window.addEventListener('hashchange', navigate)
    document.addEventListener('keydown', keys)
    return () => {
      window.removeEventListener('hashchange', navigate)
      document.removeEventListener('keydown', keys)
      history.scrollRestoration = restore
    }
  }, [])
  useLayoutEffect(() => {
    document.title =
      page.kind === 'home' ? bookName : (page.title || 'Page not found') + ' · Dev Handbook'
    if (page.item) setLast(page.item.id)
    if (route === '#chapters') {
      const element = document.getElementById('chapters')
      element?.scrollIntoView()
      element?.focus({ preventScroll: true })
      previous.current = route
      return
    }
    if (route !== previous.current) {
      const isIndex = ['home', 'chapter', 'examples', 'bookmarks', 'skills', 'new'].includes(
        page.kind,
      )
      window.scrollTo(0, isIndex ? positions.current.get(route) || 0 : 0)
      main.current.focus({ preventScroll: true })
      previous.current = route
    }
  }, [route, page.item, page.kind, page.title])
  return (
    <ReaderContext.Provider value={reader}>
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault()
          main.current.focus()
        }}
      >
        Skip to content
      </a>
      <Header page={page} theme={theme} setTheme={chooseTheme} openSearch={() => setSearch('')} />
      {(!canRead || !canSave) && (
        <p className="container" role="status">
          Storage is unavailable. Bookmarks and progress will last until you reload.
        </p>
      )}
      <main id="main" ref={main} tabIndex="-1">
        <Suspense fallback={loading}>
          <Page page={page} />
        </Suspense>
      </main>
      <Footer />
      {search !== null && <SearchBox initialQuery={search} close={() => setSearch(null)} />}
      {demo && <Preview item={demo} close={closeDemo} />}
    </ReaderContext.Provider>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
