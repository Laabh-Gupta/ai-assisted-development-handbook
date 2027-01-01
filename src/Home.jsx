import { version } from '../package.json'
import {
  ArrowRight,
  ArrowUpRight,
  LayoutGrid,
  List,
  BookOpen,
  Layers,
  ListChecks,
  Check,
  ArrowUp,
} from 'lucide-react'
import ChapterArt from './ChapterArt'
import { useReader, useStored, IconButton } from './shared'
import {
  chapters,
  chapterCount,
  byId,
  skills,
  additions,
  rules,
  chapterURL,
  count,
  pageURL,
  repoURL,
  recipes,
} from './book'
import { demos } from './demos/catalog'
import { Brand } from './Header'
import { SplitView } from './demos/Compare'
import { useState } from 'react'

function NewSkills() {
  const [amount, setAmount] = useState(48)
  const featured = byId['image-comparison-slider']
  if (!featured) return null
  return (
    <section className="new-skills" aria-labelledby="new-title">
      <div>
        <span className="mono eyebrow">An example from the book</span>
        <h2 id="new-title">
          <a href={pageURL(featured)}>
            {featured.title}
            <ArrowUpRight size={22} aria-hidden="true" />
          </a>
        </h2>
        <p>
          Drag the divider to change the time of day. Open the lesson for the code or explore{' '}
          {count(additions.filter((item) => item.workshop).length, 'new hands-on skill')} across all
          nine chapters.
        </p>
        <a className="new-link" href="#/new">
          Browse all {additions.length} additions <ArrowRight size={17} aria-hidden="true" />
        </a>
      </div>
      <SplitView amount={amount} setAmount={setAmount} />
    </section>
  )
}

function Byline() {
  return (
    <span className="byline">
      By{' '}
      <a href="https://laabh-portfolio.netlify.app/" rel="noopener noreferrer" target="_blank">
        Laabh Gupta
      </a>
    </span>
  )
}
function ChapterCard({ chapter: ch }) {
  const { read } = useReader()
  const completed = ch.ids.filter((id) => read.includes(id)).length
  const demoCount = ch.ids.filter((id) => demos[id]).length
  return (
    <a
      className="chapter-card"
      data-ink={ch.id}
      href={chapterURL(ch.id)}
      onPointerMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect()
        event.currentTarget.style.setProperty('--x', event.clientX - bounds.x + 'px')
        event.currentTarget.style.setProperty('--y', event.clientY - bounds.y + 'px')
      }}
    >
      <div className="chapter-copy">
        <span className="mono chapter-no">Chapter {ch.number}</span>
        <h3>{ch.title}</h3>
        <p>{ch.description}</p>
      </div>
      <ChapterArt id={ch.id} />
      <div className="card-count">
        {chapterCount(ch)}
        {!!demoCount && !ch.ruleCount && (
          <>
            <span className="sep-dot" />
            <span>{count(demoCount, 'demo')}</span>
          </>
        )}
        {!!completed && (
          <span className="card-progress">
            <Check size={14} />
            {completed} read
          </span>
        )}
      </div>
      <ArrowRight size={19} className="card-arrow" />
      {!!completed && (
        <span className="card-ruler" style={{ width: (completed / ch.ids.length) * 100 + '%' }} />
      )}
    </a>
  )
}
export function Home() {
  const [layout, setLayout] = useStored('layout', 'grid')
  const { last } = useReader()
  const list = layout === 'list'
  return (
    <div className="container home">
      <section className="hero">
        <div className="hero-copy">
          <div className="publication">
            <span className="eyebrow mono">Expanded edition · v{version}</span>
            <Byline />
          </div>
          <h1>
            The <em>AI-Assisted</em>
            <br /> Development Handbook
          </h1>
          <p>
            A practical guide to building software with AI. Explore skills, try live examples, and
            take your app from idea to production.
          </p>
          <div className="stats">
            <a
              href="#chapters"
              onClick={(e) => {
                e.preventDefault()
                const el = document.getElementById('chapters')
                el.scrollIntoView()
                el.focus({ preventScroll: true })
              }}
            >
              <BookOpen />
              {count(chapters.length, 'chapter')}
            </a>
            <a href="#/skills">
              <Layers />
              {count(skills.length, 'skill')}
            </a>
            <a href={chapterURL('production')}>
              <ListChecks />
              {count(rules.length, 'production rule')}
            </a>
          </div>
        </div>
        <div className="plate">
          <img
            src="./cover-768.webp"
            srcSet="./cover-768.webp 768w, ./cover-1536.webp 1536w"
            sizes="(max-width: 700px) 80vw, (max-width: 1280px) 40vw, 480px"
            alt="An open handbook with a blue ribbon, a wireframe cube, code brackets and a database suspended above its pages."
            width="1536"
            height="1024"
            fetchPriority="high"
          />
        </div>
      </section>
      <section aria-labelledby="chapters">
        <div className="section-heading">
          <h2 id="chapters" tabIndex="-1">
            Table of contents
          </h2>
          <div className="chapter-actions">
            <a className="new-link" href="#/new">
              New skills <ArrowRight size={16} aria-hidden="true" />
            </a>
            <div className="layout-group" role="group" aria-label="Chapter view">
              <IconButton label="Grid view" aria-pressed={!list} onClick={() => setLayout('grid')}>
                <LayoutGrid size={17} />
              </IconButton>
              <IconButton label="List view" aria-pressed={list} onClick={() => setLayout('list')}>
                <List size={19} />
              </IconButton>
            </div>
          </div>
        </div>
        {last && Object.hasOwn(byId, last) && (
          <a className="resume" href={pageURL(byId[last])}>
            <BookOpen size={17} />
            <span>Continue reading</span>
            <strong>{byId[last].title}</strong>
            <ArrowRight size={17} />
          </a>
        )}
        <div className={'chapter-grid' + (list ? ' as-list' : '')}>
          {chapters.map((ch) => (
            <ChapterCard key={ch.id} chapter={ch} />
          ))}
        </div>
      </section>
      <NewSkills />
      <section className="home-recipes">
        <div className="section-heading">
          <h2>Practical walkthroughs</h2>
        </div>
        <div className="recipe-grid">
          {recipes.map((item, i) => (
            <a key={item.id} href={pageURL(item)}>
              <span className="mono">0{i + 1}</span>
              <span>{item.title}</span>
              <ArrowUpRight size={17} />
            </a>
          ))}
        </div>
      </section>
      <details className="colophon">
        <summary>How this handbook uses its own skills</summary>
        <p>
          The chapter cards use <a href="#/skill/css">CSS Grid</a> to reflow as the screen narrows.
          On a pointer device, the <a href="#/skill/glowcard">GlowCard effect</a> follows the
          cursor. Keyboard users get a visible focus outline on the same links.
        </p>
        <p>
          <a href="#/skill/reactjs">React</a> keeps your bookmarks in sync across the reading list
          and article pages. The examples load on demand, and the motion demos respect{' '}
          <a href="#/skill/static-fallback-and-motion-preferences">reduced motion</a>.
        </p>
        <p>
          The cover uses <a href="#/rule/perf-04">two image sizes</a>. Its dimensions reserve space
          so the contents stay in place as the illustration loads.
        </p>
      </details>
    </div>
  )
}
export function Footer() {
  return (
    <footer className="container">
      <div>
        <Brand />
        <span>
          <Byline /> and{' '}
          <a href={repoURL + '/graphs/contributors'} rel="noopener noreferrer" target="_blank">
            contributors
          </a>
        </span>
      </div>
      <div className="footer-links">
        <a href={repoURL + '/blob/main/CHANGELOG.md'} rel="noopener noreferrer" target="_blank">
          What’s new · v{version}
        </a>
        <a href={repoURL + '/blob/main/LICENSE'} rel="noopener noreferrer" target="_blank">
          CC BY 4.0 &amp; MIT
        </a>
        <button
          onClick={() => {
            document.getElementById('main').focus({ preventScroll: true })
            window.scrollTo({ top: 0 })
          }}
        >
          Back to top <ArrowUp size={15} />
        </button>
      </div>
    </footer>
  )
}
