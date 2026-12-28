import { useState, useRef } from 'react'
import { ArrowRight, Check, ChevronRight, Search, ArrowUpRight, X } from 'lucide-react'
import {
  chapters,
  byId,
  chapterById,
  chapterURL,
  pageURL,
  count,
  firstLine,
  number,
  items,
  recipes,
  skills,
} from './book'
import { Blank, Crumbs, DemoButton, Save, ReadingLink, useReader, IconButton } from './shared'
import { demos } from './demos/catalog'
import ChapterArt from './ChapterArt'

// Retain a filter only on its browser history entry, so Back restores the list.
function useFilter(key, initial) {
  const [value, setValue] = useState(() =>
    history.state?.listing === location.hash ? (history.state[key] ?? initial) : initial,
  )
  return [
    value,
    (next) => {
      setValue(next)
      history.replaceState({ ...history.state, listing: location.hash, [key]: next }, '')
    },
  ]
}
function Entry({ item, index, showGroup = false }) {
  const { read } = useReader()
  const done = read.includes(item.id)
  const label = item.code || (item.chapter ? number(index) : '')
  return (
    <div className="entry">
      <a className="entry-main" href={pageURL(item)}>
        {!showGroup && (
          <span className={'mono entry-no' + (item.code ? ' code-no' : '')}>{label}</span>
        )}
        <div>
          {showGroup && (
            <span className="entry-source mono">
              {item.code || chapterById[item.chapter]?.title || 'Walkthrough'}
            </span>
          )}
          <h3>
            {item.title}
            {done && <Check className="checkmark" aria-label="Read" size={18} />}
          </h3>
          <p>{firstLine(item.description)}</p>
        </div>
      </a>
      <div className="entry-tools">
        <DemoButton item={item} />
        <Save item={item} />
        <ChevronRight size={19} aria-hidden="true" className="entry-chevron" />
      </div>
    </div>
  )
}
function FilterBar({ query, change, placeholder, children }) {
  return (
    <div className="filter-bar">
      <label className="filter-input">
        <Search size={17} />
        <input
          aria-label={placeholder}
          placeholder={placeholder}
          value={query}
          onChange={(e) => change(e.target.value)}
        />
        {query && (
          <IconButton label="Clear filter" onClick={() => change('')}>
            <X size={15} />
          </IconButton>
        )}
      </label>
      {children}
    </div>
  )
}
const matches = (item, q) =>
  [item.title, item.code, item.description, item.type, item.group, item.example, item.why]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()
    .includes(q.trim().toLowerCase())
export function Chapter({ chapter: ch }) {
  const { read } = useReader()
  const rules = ch.id === 'production'
  const [query, setQuery] = useFilter('query', '')
  const [mode, setMode] = useFilter('mode', 'all')
  const [selected, setSelected] = useFilter('section', 'all')
  const results = useRef(null)
  function filterSection(section) {
    setSelected(section)
    if (results.current.getBoundingClientRect().top < 0)
      results.current.scrollIntoView({ block: 'start' })
  }
  const numDemos = ch.ids.filter((id) => demos[id]).length
  const done = ch.ids.filter((id) => read.includes(id)).length
  function clear() {
    setSelected('all')
    setQuery('')
    setMode('all')
  }
  const groups = ch.groups
    .filter((g) => selected === 'all' || selected === g.title)
    .map((g) => ({
      ...g,
      ids: g.ids.filter(
        (id) =>
          matches(byId[id], query) &&
          (mode === 'all' ||
            (mode === 'demo' && demos[id]) ||
            (mode === 'unread' && !read.includes(id)) ||
            byId[id].type === mode),
      ),
    }))
    .filter((g) => g.ids.length)
  const next = chapters[Number(ch.number)]
  return (
    <div className="container chapter-page" data-ink={ch.id}>
      <Crumbs leaf={ch.title} />
      <section className="chapter-head">
        <div>
          <div className="mono eyebrow">Chapter {ch.number}</div>
          <h1>{ch.title}</h1>
          <p>
            {ch.description}{' '}
            {rules
              ? 'Checks apply whenever the feature exists. Use optional techniques when you have evidence they will help.'
              : ''}
          </p>
          <div className="chapter-stats">
            <span>{count(ch.ids.length, rules ? 'rule' : 'skill')}</span>
            {numDemos > 0 && (
              <>
                <span className="sep-dot" />
                <span>{count(numDemos, 'interactive example')}</span>
              </>
            )}
            {done > 0 && (
              <>
                <span className="sep-dot" />
                <span>{done} read</span>
              </>
            )}
          </div>
        </div>
        <ChapterArt id={ch.id} />
      </section>
      <div ref={results} className="chapter-layout">
        <aside className="chapter-side">
          <p className="mono">In this chapter</p>
          <div className="side-filter">
            {[
              { title: 'all', label: rules ? 'All rules' : 'All skills', ids: ch.ids },
              ...ch.groups,
            ].map((g) => (
              <button
                key={g.title}
                aria-pressed={selected === g.title}
                onClick={() => filterSection(g.title)}
              >
                {g.label}
                <small>{g.ids.length}</small>
              </button>
            ))}
          </div>
          {rules && (
            <div className="side-recipes">
              <p className="mono">Walkthroughs</p>
              {recipes.map((r) => (
                <a key={r.id} href={pageURL(r)}>
                  {r.title}
                  <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          )}
        </aside>
        <div>
          <FilterBar
            query={query}
            change={setQuery}
            placeholder={rules ? 'Find a rule…' : 'Find a skill…'}
          >
            <select
              aria-label="Chapter section"
              className="mobile-section"
              value={selected}
              onChange={(e) => setSelected(e.target.value)}
            >
              <option value="all">All sections</option>
              {ch.groups.map((g) => (
                <option key={g.title} value={g.title}>
                  {g.label}
                </option>
              ))}
            </select>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value)}
              aria-label="Filter entries"
            >
              <option value="all">{rules ? 'All rules' : 'All skills'}</option>
              {numDemos > 0 && <option value="demo">With demos</option>}
              {rules && (
                <>
                  <option value="Check">Checks</option>
                  <option value="Option">Optional techniques</option>
                </>
              )}
              <option value="unread">Unread</option>
            </select>
          </FilterBar>
          {groups.map((g) => (
            <section className="entry-group" key={g.title}>
              <h2>{g.label}</h2>
              {g.ids.map((id) => (
                <Entry key={id} item={byId[id]} index={ch.ids.indexOf(id) + 1} />
              ))}
            </section>
          ))}
          {!groups.length && (
            <Blank onReset={clear} heading="No matching entries">
              Try a different section or remove a filter.
            </Blank>
          )}
          {rules && (
            <section className="mobile-recipe-list">
              <h2>Walkthroughs</h2>
              {recipes.map((r) => (
                <ReadingLink key={r.id} item={r} />
              ))}
            </section>
          )}
          <a className="next-chapter" href={next ? chapterURL(next.id) : '#/'}>
            <span>{next ? 'Next chapter' : 'Return to'}</span>
            {next ? next.title : 'Table of contents'} <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </div>
  )
}
export function Collection({ kind }) {
  const bookmarks = kind === 'bookmarks'
  const index = kind === 'skills'
  const { saved } = useReader()
  const [query, setQuery] = useFilter('query', '')
  const [group, setGroup] = useFilter('group', 'all')
  const all = bookmarks
    ? saved.map((id) => byId[id])
    : index
      ? skills
      : items.filter((item) => demos[item.id])
  const available = chapters.filter((ch) => all.some((item) => item.chapter === ch.id))
  const shown = all.filter(
    (item) =>
      matches(item, query) && (group === 'all' || (item.chapter || 'walkthroughs') === group),
  )
  const title = bookmarks ? 'Bookmarks' : index ? 'Skill index' : 'Interactive examples'
  return (
    <div className="container collection">
      <Crumbs leaf={title} />
      <div className="collection-head">
        <div className="eyebrow mono">
          {bookmarks ? 'Your library' : count(all.length, index ? 'skill' : 'demo')}
        </div>
        <h1>{title}</h1>
        <p>
          {bookmarks
            ? 'Your saved skills, rules, and walkthroughs live in this browser.'
            : index
              ? 'Explore the complete collection of design patterns, AI skills, tools, and engineering practices. Choose a topic to see its example and verification steps.'
              : 'Try one pattern at a time, then open its page to see how it works. These original examples use local sample data. They run without third-party agents or services.'}
        </p>
      </div>
      {!all.length ? (
        <Blank heading="Your reading list is empty">
          Use the bookmark icon on a page to keep it here.
        </Blank>
      ) : (
        <>
          <FilterBar
            query={query}
            change={setQuery}
            placeholder={
              bookmarks ? 'Search bookmarks…' : index ? 'Find a skill…' : 'Find an example…'
            }
          >
            <select aria-label="Chapter" value={group} onChange={(e) => setGroup(e.target.value)}>
              <option value="all">All chapters</option>
              {available.map((ch) => (
                <option key={ch.id} value={ch.id}>
                  {ch.title}
                </option>
              ))}
              {all.some((item) => !item.chapter) && (
                <option value="walkthroughs">Walkthroughs</option>
              )}
            </select>
          </FilterBar>
          <h2 className="collection-count" role="status">
            {count(shown.length, bookmarks ? 'bookmark' : index ? 'skill' : 'example')}
          </h2>
          {shown.map((item) => (
            <Entry key={item.id} item={item} showGroup />
          ))}
          {!shown.length && (
            <Blank
              heading="No matches"
              onReset={() => {
                setQuery('')
                setGroup('all')
              }}
            >
              Try another term or chapter.
            </Blank>
          )}
        </>
      )}
    </div>
  )
}
