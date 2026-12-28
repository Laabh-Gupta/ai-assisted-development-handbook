import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Search,
  X,
  ArrowUp,
  ArrowDown,
  CornerDownLeft,
  ArrowRight,
  BookOpen,
  Compass,
  ListChecks,
  Layers,
  Footprints,
} from 'lucide-react'
import { Dialog, IconButton } from './shared'
import { findPages, count } from './book'

const scopes = { all: 'All', skill: 'Skills', rule: 'Rules', recipe: 'Walkthroughs' }
const icons = {
  index: Compass,
  chapter: BookOpen,
  skill: Layers,
  rule: ListChecks,
  recipe: Footprints,
}
const suggestions = ['Cards that glow on hover', 'Stop double payments', 'Chat with my PDF']

function Result({ result, index, active, close, browsing }) {
  const Icon = icons[result.kind]
  return (
    <a
      tabIndex={-1}
      href={result.url}
      id={'match-' + index}
      role="option"
      onClick={close}
      aria-selected={active}
    >
      <Icon size={18} aria-hidden="true" className="match-icon" />
      <span className="match-copy">
        <span className="match-label">
          {result.title}
          <small>{result.detail}</small>
        </span>
        {!browsing && <span className="match-description">{result.snippet}</span>}
      </span>
      <ArrowRight size={16} aria-hidden="true" className="match-go" />
    </a>
  )
}

export default function SearchBox({ initialQuery, close }) {
  const [query, setQuery] = useState(initialQuery)
  const [kind, setKind] = useState('all')
  const [index, setIndex] = useState(0)
  const list = useRef(null)
  const input = useRef(null)
  const browsing = !query.trim()
  const results = useMemo(() => findPages(query, { kind }), [query, kind])
  const relatedAt = results.findIndex((result) => result.related)
  const direct = relatedAt === -1 ? results : results.slice(0, relatedAt)
  const more = relatedAt === -1 ? [] : results.slice(relatedAt)
  useEffect(() => {
    if (!index) list.current.scrollTop = 0
    else list.current.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [index, query, kind])
  function handleKey(e) {
    if (e.nativeEvent.isComposing || !results.length) return
    if (e.key === 'Enter') {
      e.preventDefault()
      location.hash = results[index].url
      close()
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      setIndex((i) => (i + (e.key === 'ArrowUp' ? -1 : 1) + results.length) % results.length)
    }
  }
  function change(value) {
    setQuery(value)
    setIndex(0)
    if (!value.trim()) setKind('all')
  }
  function fill(value) {
    change(value)
    setKind('all')
    input.current.focus()
  }
  function chooseScope(scope) {
    setKind(scope)
    setIndex(0)
    input.current.focus()
  }
  return (
    <Dialog label="Search the handbook" close={close} className="search-modal">
      <div className="search-line">
        <Search size={21} aria-hidden="true" />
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
          placeholder="Describe what you need…"
          enterKeyHint="search"
        />
        {query && (
          <IconButton label="Clear search" onClick={() => fill('')}>
            <X size={17} />
          </IconButton>
        )}
        <button
          className="esc"
          onClick={close}
          aria-label="Close search (Esc)"
          aria-keyshortcuts="Escape"
        >
          <span className="search-escape-key">Esc</span>
          <span className="search-close-label">Close</span>
        </button>
      </div>
      {!browsing && (
        <div className="scope-bar" role="group" aria-label="Search in">
          {Object.entries(scopes).map(([scope, label]) => (
            <button
              type="button"
              key={scope}
              aria-pressed={kind === scope}
              onClick={() => chooseScope(scope)}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      {(browsing || !results.length) && (
        <div className="search-suggestions">
          {browsing ? (
            <p>Try a question, a name or a rule code.</p>
          ) : kind === 'all' ? (
            <p>No close match. Try a shorter question or another name for the topic.</p>
          ) : (
            <button onClick={() => chooseScope('all')}>
              Search all topics <ArrowRight size={13} />
            </button>
          )}
          {(kind === 'all' || browsing) && (
            <div>
              {suggestions.map((label) => (
                <button type="button" key={label} onClick={() => fill(label)}>
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
      <p className="mono result-summary" role="status">
        {browsing
          ? 'Browse chapters'
          : count(direct.length, 'result') + (more.length ? ' · ' + more.length + ' related' : '')}
      </p>
      <div id="matches" role="listbox" aria-label="Search results" ref={list}>
        {direct.map((result, i) => (
          <Result
            key={result.url}
            result={result}
            index={i}
            active={index === i}
            close={close}
            browsing={browsing}
          />
        ))}
        {more.length > 0 && (
          <div role="group" aria-label="Related topics">
            <div className="mono more-results" aria-hidden="true">
              Related topics
            </div>
            {more.map((result, i) => (
              <Result
                key={result.url}
                result={result}
                index={i + relatedAt}
                active={index === i + relatedAt}
                close={close}
              />
            ))}
          </div>
        )}
      </div>
      <div className="search-tips">
        <ArrowUp size={13} />
        <ArrowDown size={13} /> Navigate <CornerDownLeft size={14} /> Open page
      </div>
    </Dialog>
  )
}
