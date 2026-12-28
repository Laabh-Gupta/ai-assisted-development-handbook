import { useEffect, useRef, useState } from 'react'
import {
  Search,
  Sun,
  Moon,
  BookOpen,
  Bookmark,
  ArrowRight,
  Menu,
  ChevronRight,
  X,
  ArrowUp,
  ArrowDown,
  CornerDownLeft,
} from 'lucide-react'
import { Dialog, IconButton, CloseButton } from './shared'
import { findPages, chapterURL, repoURL } from './book'

function GitHubIcon() {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.1.79-.25.79-.55v-2.17c-3.23.7-3.91-1.37-3.91-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.06-.73.08-.71.08-.71 1.17.08 1.78 1.19 1.78 1.19 1.04 1.78 2.72 1.26 3.39.96.1-.75.4-1.26.74-1.55-2.58-.29-5.29-1.29-5.29-5.74 0-1.27.45-2.31 1.2-3.12-.12-.3-.52-1.48.11-3.08 0 0 .98-.32 3.2 1.19a11.04 11.04 0 0 1 5.82 0c2.22-1.51 3.2-1.19 3.2-1.19.63 1.6.23 2.78.11 3.08.75.81 1.2 1.85 1.2 3.12 0 4.46-2.72 5.44-5.31 5.73.42.36.79 1.07.79 2.16v3.2c0 .31.21.66.8.55A11.6 11.6 0 0 0 12 .7Z" />
    </svg>
  )
}
export function Brand() {
  return (
    <a className="brand" href="#/" aria-label="Dev Handbook home">
      <img src="./book.svg" alt="" width="36" height="36" />
      Dev Handbook
    </a>
  )
}
const nav = [
  ['Contents', '#/'],
  ['Examples', '#/examples'],
  ['Production Rules', chapterURL('production')],
  ['Bookmarks', '#/bookmarks'],
]
function Navigation({ page, close }) {
  const active =
    page.chapter?.id === 'production' || page.kind === 'recipe'
      ? 2
      : page.kind === 'examples'
        ? 1
        : page.kind === 'bookmarks'
          ? 3
          : 0
  return (
    <nav aria-label="Main">
      {nav.map(([title, url], i) => (
        <a
          key={title}
          href={url}
          aria-current={active === i ? 'location' : undefined}
          onClick={close}
        >
          {i === 3 && <Bookmark size={16} />}
          {title}
          <ChevronRight size={17} className="mobile-arrow" />
        </a>
      ))}
    </nav>
  )
}
const nextMode = {
  dark: { theme: 'light', icon: Sun },
  light: { theme: 'paper', icon: BookOpen },
  paper: { theme: 'dark', icon: Moon },
}
export function Header({ page, theme, setTheme, openSearch }) {
  const [menu, setMenu] = useState(false)
  const { theme: next, icon: ModeIcon } = nextMode[theme]
  const mode = 'Switch to ' + next + ' mode'
  return (
    <header className="header">
      <div className="container topbar">
        <Brand />
        <Navigation page={page} />
        <div className="head-actions">
          <button className="search-trigger" aria-label="Search handbook" onClick={openSearch}>
            <Search size={17} />
            <span>Search handbook</span>
            <kbd>/</kbd>
          </button>
          <IconButton
            label={mode}
            aria-description={'Current mode is ' + theme + '. Cycle through dark, light and paper.'}
            title={mode + ' · Dark / Light / Paper'}
            onClick={() => setTheme(next)}
          >
            <ModeIcon size={20} />
          </IconButton>
          <a
            href={repoURL}
            className="icon-btn github"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Handbook on GitHub"
            title="Handbook on GitHub"
          >
            <GitHubIcon />
          </a>
          <IconButton className="menu-btn" label="Open navigation" onClick={() => setMenu(true)}>
            <Menu size={23} />
          </IconButton>
        </div>
      </div>
      {menu && (
        <Dialog className="navigation-modal" label="Navigation" close={() => setMenu(false)}>
          <div className="modal-bar">
            <strong>Navigation</strong>
            <CloseButton onClick={() => setMenu(false)} />
          </div>
          <Navigation page={page} close={() => setMenu(false)} />
          <a className="mobile-github" href={repoURL} target="_blank" rel="noopener noreferrer">
            <GitHubIcon />
            View on GitHub
          </a>
        </Dialog>
      )}
    </header>
  )
}
export function SearchBox({ close }) {
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const list = useRef(null)
  const input = useRef(null)
  const results = findPages(query)
  useEffect(() => {
    list.current.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [index, query])
  function handleKey(e) {
    if (e.isComposing || !results.length) return
    if (e.key === 'Enter') {
      e.preventDefault()
      location.hash = results[index].url
      close()
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      setIndex((i) => (i + (e.key === 'ArrowUp' ? -1 : 1) + results.length) % results.length)
    }
  }
  const change = (value) => {
    setQuery(value)
    setIndex(0)
  }
  return (
    <Dialog label="Search the handbook" close={close} className="search-modal">
      <div className="search-line">
        <Search size={21} />
        <input
          type="text"
          data-initial
          value={query}
          onChange={(e) => change(e.target.value)}
          onKeyDown={handleKey}
          ref={input}
          role="combobox"
          aria-expanded="true"
          aria-label="Search chapters, skills and rules"
          autoComplete="off"
          aria-autocomplete="list"
          aria-controls="matches"
          aria-activedescendant={results.length ? 'match-' + index : undefined}
          placeholder="Search chapters, skills, and rules…"
        />
        {query && (
          <IconButton
            label="Clear search"
            onClick={() => {
              change('')
              input.current.focus()
            }}
          >
            <X size={17} />
          </IconButton>
        )}
        <button className="esc" onClick={close} aria-label="Close search">
          Esc
        </button>
      </div>
      <p className="mono result-summary" role="status">
        {query.trim() ? results.length + ' results' : 'Browse chapters'}
      </p>
      <div id="matches" role="listbox" aria-label="Search results" ref={list}>
        {results.map((result, i) => (
          <a
            key={result.url}
            tabIndex={-1}
            href={result.url}
            id={'match-' + i}
            role="option"
            onClick={close}
            aria-selected={i === index}
          >
            <span>
              {result.title}
              <small>{result.detail}</small>
            </span>
            <ArrowRight size={17} />
          </a>
        ))}
      </div>
      {!results.length && (
        <p className="nothing-found">Try a shorter term, such as “cache” or “tabs”.</p>
      )}
      <div className="search-tips">
        <ArrowUp size={13} />
        <ArrowDown size={13} /> Navigate <CornerDownLeft size={14} /> Open page
      </div>
    </Dialog>
  )
}
