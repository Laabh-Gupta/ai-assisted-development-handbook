import { memo, useState, useRef } from 'react'
import {
  ArrowRight,
  Check,
  ChevronRight,
  Search,
  ArrowUpRight,
  X,
  LayoutGrid,
  List,
} from 'lucide-react'
import {
  chapters,
  additions,
  byId,
  chapterById,
  chapterCount,
  chapterURL,
  pageURL,
  count,
  firstLine,
  findPages,
  number,
  items,
  recipes,
  skills,
} from './book'
import { Blank, Crumbs, DemoButton, Save, ReadingLink, useReader, IconButton } from './shared'
import { demos, simulations } from './demos/catalog'
import { ExamplePoster } from './Preview'
import './styles/gallery.css'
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
function ViewSwitch({ grid, setGrid }) {
  return (
    <div className="layout-group" role="group" aria-label="Example layout">
      <IconButton
        label="Grid view"
        title="Grid view"
        aria-pressed={grid}
        onClick={() => setGrid(true)}
      >
        <LayoutGrid size={17} />
      </IconButton>
      <IconButton
        label="List view"
        title="List view"
        aria-pressed={!grid}
        onClick={() => setGrid(false)}
      >
        <List size={19} />
      </IconButton>
    </div>
  )
}

const Entry = memo(function Entry({
  item,
  snippet,
  index,
  showGroup = false,
  grid = false,
  eager = false,
}) {
  const { read } = useReader()
  const done = read.includes(item.id)
  const label = item.code || (item.chapter ? number(index) : '')
  return (
    <div
      className={grid ? 'entry example-card' : 'entry'}
      data-page={item.id}
      data-ink={grid ? item.chapter : undefined}
    >
      {grid && <ExamplePoster id={item.id} eager={eager} />}
      <a className="entry-main" href={pageURL(item)}>
        {!showGroup && !grid && (
          <span className={'mono entry-no' + (item.code ? ' code-no' : '')}>{label}</span>
        )}
        <div>
          {(showGroup || grid) && (
            <span className="entry-source mono">
              {showGroup ? item.code || chapterById[item.chapter]?.title || 'Walkthrough' : label}
              {grid && (simulations.has(item.id) ? ' · Local simulation' : ' · Live preview')}
            </span>
          )}
          <h3>
            {item.title}
            {done && <Check className="checkmark" aria-label="Read" size={18} />}
          </h3>
          <p>{snippet || firstLine(item.description)}</p>
        </div>
      </a>
      <div className="entry-tools">
        <DemoButton item={item} />
        <Save item={item} />
        {!grid && <ChevronRight size={19} aria-hidden="true" className="entry-chevron" />}
      </div>
    </div>
  )
})
function FilterBar({ query, change, placeholder, children }) {
  return (
    <div className="filter-bar">
      <div className="filter-input">
        <Search size={17} />
        <input
          aria-label={placeholder}
          placeholder={placeholder.replace('…', ' or describe it…')}
          value={query}
          onChange={(e) => change(e.target.value)}
        />
        {query && (
          <IconButton label="Clear filter" onClick={() => change('')}>
            <X size={15} />
          </IconButton>
        )}
      </div>
      {children}
    </div>
  )
}
function SearchNotice({ query, total, noun, showCount = true }) {
  const { openSearch } = useReader()
  return (
    <div className="scoped-search">
      {showCount && <span role="status">{count(total, noun)}</span>}
      <button type="button" onClick={() => openSearch(query)}>
        Search whole handbook <ArrowRight size={15} aria-hidden="true" />
      </button>
    </div>
  )
}

// Map preserves ranking and keeps the matched sentence with the correct page.
function rankedItems(ids, query) {
  const ranked = new Map()
  const related = []
  if (query.trim()) {
    for (const result of findPages(query, { ids: new Set(ids) })) {
      if (result.related) related.push(result)
      else ranked.set(result.id, result.snippet)
    }
  }
  return { ranked, related }
}

function RelatedResults({ results }) {
  if (!results.length) return null
  return (
    <section className="search-related" aria-label="Related topics">
      <h2 className="mono">Related topics</h2>
      <div>
        {results.map(({ id, url, detail, title, snippet }) => (
          <a key={id} href={url} className="reading-link">
            <span>
              <small className="mono">{detail}</small>
              {title}
              <span className="related-description">{snippet}</span>
            </span>
            <ChevronRight size={17} aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  )
}

export function Chapter({ chapter: ch }) {
  const { read } = useReader()
  const rules = ch.id === 'production'
  const [grid, setGrid] = useFilter('grid', ['ui-design', 'ux-design', 'frontend'].includes(ch.id))
  const hasBothKinds =
    ch.ids.some((id) => simulations.has(id)) &&
    ch.ids.some((id) => !simulations.has(id) && demos[id])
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
  const sections = ch.groups
    .filter((g) => selected === 'all' || selected === g.title)
    .map((g) => ({
      ...g,
      ids: g.ids.filter(
        (id) =>
          mode === 'all' ||
          (mode === 'demo' && demos[id]) ||
          (mode === 'skills' && !byId[id].code) ||
          (mode === 'rules' && Boolean(byId[id].code)) ||
          (mode === 'interactive' && !simulations.has(id)) ||
          (mode === 'simulation' && simulations.has(id)) ||
          (mode === 'unread' && !read.includes(id)) ||
          byId[id].type === mode,
      ),
    }))
    .filter((g) => g.ids.length)
  const searching = Boolean(query.trim())
  const { ranked, related } = rankedItems(
    sections.flatMap((g) => g.ids),
    query,
  )
  const groups = searching
    ? ranked.size
      ? [{ title: 'matches', ids: [...ranked.keys()] }]
      : []
    : sections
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
              ? 'Use the rules as a checklist, then practise release decisions in the production skills.'
              : ''}
          </p>
          <div className="chapter-stats">
            <span>{chapterCount(ch)}</span>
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
              { title: 'all', label: rules ? 'All entries' : 'All skills', ids: ch.ids },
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
            placeholder={rules ? 'Find a rule or skill…' : 'Find a skill…'}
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
              <option value="all">{rules ? 'All entries' : 'All skills'}</option>
              {rules && (
                <>
                  <option value="rules">Production rules</option>
                  <option value="skills">Production skills</option>
                </>
              )}
              {rules && numDemos > 0 && <option value="demo">With demos</option>}
              {hasBothKinds && (
                <>
                  <option value="interactive">Live previews</option>
                  <option value="simulation">Local simulations</option>
                </>
              )}
              {rules && (
                <>
                  <option value="Check">Checks</option>
                  <option value="Option">Optional techniques</option>
                </>
              )}
              <option value="unread">Unread</option>
            </select>
            {!rules && <ViewSwitch grid={grid} setGrid={setGrid} />}
          </FilterBar>
          {searching && (
            <SearchNotice query={query} total={ranked.size} noun={rules ? 'result' : 'skill'} />
          )}
          {groups.map((g, groupIndex) => (
            <section className={searching ? 'ranked-entries' : 'entry-group'} key={g.title}>
              <h2 className={searching ? 'visually-hidden' : undefined}>
                {g.label || 'Search results'}
              </h2>
              <div className={grid ? 'example-grid' : undefined}>
                {g.ids.map((id, i) => (
                  <Entry
                    key={id}
                    item={byId[id]}
                    snippet={ranked.get(id)}
                    index={ch.ids.indexOf(id) + 1 - (byId[id].code ? 0 : ch.ruleCount)}
                    grid={grid}
                    eager={groupIndex === 0 && i < 4}
                  />
                ))}
              </div>
            </section>
          ))}
          <RelatedResults results={related} />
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
// Show the range of interactions first. Keep the book's order in chapters and the skill index.
const featured = [
  'progress-ring',
  'glowcard',
  'ai-input',
  'animated-tabs',
  'display-modes',
  'activity-heatmap',
  'image-comparison-slider',
]
const examples = [
  ...featured.map((id) => byId[id]),
  ...items.filter((item) => demos[item.id] && !featured.includes(item.id)),
]

export function Collection({ kind }) {
  const bookmarks = kind === 'bookmarks'
  const fresh = kind === 'new'
  const index = kind === 'skills' || fresh
  const [grid, setGrid] = useFilter('grid', kind === 'examples')
  const { saved } = useReader()
  const [query, setQuery] = useFilter('query', '')
  const [group, setGroup] = useFilter('group', 'all')
  const [source, setSource] = useFilter('source', 'all')
  const all = bookmarks
    ? saved.map((id) => byId[id])
    : fresh
      ? additions
      : index
        ? skills
        : examples
  const available = chapters.filter((ch) => all.some((item) => item.chapter === ch.id))
  const scoped = all.filter(
    (item) =>
      (group === 'all' || (item.chapter || 'walkthroughs') === group) &&
      (!fresh ||
        source === 'all' ||
        (source === 'handbook'
          ? Boolean(item.workshop)
          : source === '21st'
            ? item.id === 'image-comparison-slider'
            : Boolean(item.sourceSkill) && item.sources[0].url.split('/')[3] === source)),
  )
  const { ranked, related } = rankedItems(
    scoped.map((item) => item.id),
    query,
  )
  const shown = query.trim() ? [...ranked.keys()].map((id) => byId[id]) : scoped
  const title = bookmarks
    ? 'Bookmarks'
    : fresh
      ? 'New skills'
      : index
        ? 'Skill index'
        : 'Interactive examples'
  return (
    <div className={'container collection' + (grid ? ' illustrated' : '')}>
      <Crumbs leaf={title} />
      <div className="collection-head">
        <div className="eyebrow mono">
          {bookmarks ? 'Your library' : count(all.length, index ? 'skill' : 'demo')}
        </div>
        <h1>{title}</h1>
        <p>
          {bookmarks
            ? 'Your saved skills, rules, and walkthroughs live in this browser.'
            : fresh
              ? 'Try a handbook original, explore a GitHub skill or open the 21st.dev comparison slider. Filter by chapter or source. Each example runs locally. Handbook originals include a downloadable SKILL.md file.'
              : index
                ? 'Browse design patterns, AI skills, tools and engineering practices. Search in your own words or paste a 21st.dev component or GitHub SKILL.md link to check whether it’s here.'
                : 'Open a title to try it as you read, or choose Try example for a larger view. Local simulations use sample data and never contact an outside service.'}
        </p>
      </div>
      {!all.length ? (
        <Blank heading="Your reading list is empty">
          Use the bookmark icon on a page to keep it here.
        </Blank>
      ) : (
        <>
          {fresh && (
            <div className="source-filters">
              <label>
                Source
                <select value={source} onChange={(e) => setSource(e.target.value)}>
                  <option value="all">All sources</option>
                  <option value="handbook">Handbook originals</option>
                  <option value="21st">21st.dev</option>
                  {[
                    ...new Set(
                      additions
                        .filter((i) => i.sourceSkill)
                        .map((i) => i.sources[0].url.split('/')[3]),
                    ),
                  ]
                    .sort()
                    .map((owner) => (
                      <option key={owner} value={owner}>
                        {owner}
                      </option>
                    ))}
                </select>
              </label>
              <a href="#/skills">
                All handbook skills <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          )}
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
            {!bookmarks && <ViewSwitch grid={grid} setGrid={setGrid} />}
          </FilterBar>
          <div className="collection-count">
            <h2 role="status">
              {count(shown.length, bookmarks ? 'bookmark' : index ? 'skill' : 'example')}
            </h2>
            {query.trim() && <SearchNotice query={query} showCount={false} />}
          </div>
          <div className={grid ? 'example-grid' : undefined}>
            {shown.map((item, i) => (
              <Entry
                key={item.id}
                item={item}
                snippet={ranked.get(item.id)}
                showGroup
                grid={grid}
                eager={i < 6}
              />
            ))}
          </div>
          <RelatedResults results={related} />
          {!shown.length && (
            <Blank
              heading="No matches"
              onReset={() => {
                setQuery('')
                setGroup('all')
                setSource('all')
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
