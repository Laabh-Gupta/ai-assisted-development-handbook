import { useEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight, Check, ChevronRight, FileCode2, MousePointer2 } from 'lucide-react'
import { chapterURL, number, byId, pageURL, chapters, items } from './book'
import {
  Inline,
  Crumbs,
  DemoButton,
  CopyButton,
  Save,
  Prompt,
  MarkRead,
  External,
  ReadingLink,
  useReader,
} from './shared'
import { demos } from './demos/catalog'
import { flows } from './flows'
import ChapterArt from './ChapterArt'

function ChapterNav({ item, chapter }) {
  const { read } = useReader()
  const current = useRef(null)
  const side = useRef(null)
  useEffect(() => {
    const el = current.current
    if (el && side.current) side.current.scrollTop = el.offsetTop - side.current.clientHeight / 3
  }, [item.id])
  return (
    <aside className="reader-side" aria-label="Chapter contents">
      <a href={chapterURL(chapter.id)}>
        <ArrowLeft size={16} /> {chapter.title}
      </a>
      <nav ref={side} aria-label="Pages in this chapter">
        {chapter.groups.map((g) => (
          <div key={g.title}>
            <p className="mono">{g.label}</p>
            {g.ids.map((id) => (
              <a
                ref={id === item.id ? current : null}
                key={id}
                href={pageURL(byId[id])}
                aria-current={id === item.id ? 'page' : undefined}
              >
                {byId[id].title}
                {read.includes(id) && <Check size={14} />}
              </a>
            ))}
          </div>
        ))}
      </nav>
    </aside>
  )
}
export function ArticleHeader({ item, eyebrow }) {
  return (
    <>
      <div className="article-meta">
        <span className="mono">{eyebrow}</span>
        <div className="article-actions">
          <button
            type="button"
            className="btn quiet"
            title="Jump to code and prompt"
            onClick={() => {
              const panel = document.getElementById('use-in-project')
              panel.focus({ preventScroll: true })
              panel.scrollIntoView({ block: 'start' })
            }}
          >
            <FileCode2 size={17} /> Code &amp; prompt
          </button>
          <CopyButton link />
          <Save item={item} withText />
        </div>
      </div>
      <h1>{item.title}</h1>
    </>
  )
}
function TryExample({ item }) {
  return (
    <div className="try-box">
      <div>
        <span className="mono">
          <MousePointer2 size={14} />
          Interactive example
        </span>
        <p>{demos[item.id]}</p>
        <DemoButton item={item} primary />
      </div>
      <ChapterArt id={item.chapter} />
    </div>
  )
}
function Skill({ item }) {
  const flow = flows[item.id]
  return (
    <>
      <p className="lead">
        <Inline>{item.description}</Inline>
      </p>
      {demos[item.id] && <TryExample item={item} />}
      <h2>In practice</h2>
      <p>
        <Inline>{item.example}</Inline>
      </p>
      {flow && (
        <figure className="flow" aria-label={'Example workflow for ' + item.title}>
          {flow.map((step, i) => (
            <div key={step}>
              <span className="mono">{number(i + 1)}</span>
              {step}
              {i < flow.length - 1 && <ArrowRight size={17} />}
            </div>
          ))}
        </figure>
      )}
      <h2>How to verify</h2>
      <p>
        <Inline>{item.verify}</Inline>
      </p>
      <Prompt item={item} />
    </>
  )
}
function Rule({ item }) {
  return (
    <>
      <h2>What to use</h2>
      <p>
        <Inline>{item.description}</Inline>
      </p>
      <h2>Why it matters</h2>
      <p>
        <Inline>{item.why}</Inline>
      </p>
      <h2>How to implement</h2>
      <ol className="steps">
        {item.steps.map((s) => (
          <li key={s}>
            <Inline>{s}</Inline>
          </li>
        ))}
      </ol>
      <Prompt item={item} />
      <h2>In practice</h2>
      <p>
        <Inline>{item.example}</Inline>
      </p>
      {demos[item.id] && <TryExample item={item} />}
      {item.recipe && <ReadingLink item={byId[item.recipe]} />}
      <h2>How to verify</h2>
      <p>
        <Inline>{item.verify}</Inline>
      </p>
    </>
  )
}
function ArticleLinks({ item }) {
  const linked = chapters.filter((ch) => ch.ids.some((id) => item.guides?.includes(byId[id].guide)))
  return (
    <>
      {!!item.sources.length && (
        <section className="references">
          <h2>Sources &amp; further reading</h2>
          <div>
            {item.sources.map((link) => (
              <External
                link={
                  link.name === 'Reference' ? { ...link, name: item.title + ' reference' } : link
                }
                key={link.url}
              />
            ))}
          </div>
        </section>
      )}
      {linked.length > 0 && (
        <section className="references">
          <h2>Related chapters</h2>
          <div>
            {linked.map((ch) => (
              <a className="external" key={ch.id} href={chapterURL(ch.id)}>
                {ch.title}
                <ChevronRight size={15} />
              </a>
            ))}
          </div>
        </section>
      )}
      {item.related?.length > 0 && (
        <details className="related">
          <summary>Related production rules ({item.related.length})</summary>
          {item.related.map((id) => (
            <ReadingLink item={byId[id]} key={id} />
          ))}
        </details>
      )}
    </>
  )
}
function Turns({ item }) {
  const i = items.indexOf(item)
  const prev = items[i - 1],
    next = items[i + 1]
  return (
    <nav className="turns" aria-label="Reading order">
      <a href={prev ? pageURL(prev) : chapterURL(item.chapter)}>
        <ArrowLeft size={17} />
        <span>
          <small>Previous</small>
          {prev?.title || 'Chapter overview'}
        </span>
      </a>
      <a href={next ? pageURL(next) : '#/'}>
        <span>
          <small>Next</small>
          {next?.title || 'Table of contents'}
        </span>
        <ArrowRight size={17} />
      </a>
    </nav>
  )
}
export function Article({ chapter, item }) {
  const place = number(chapter.ids.indexOf(item.id) + 1)
  return (
    <div className="container reader" data-ink={chapter.id}>
      <Crumbs chapter={chapter} leaf={item.title} />
      <div className="reading-layout">
        <ChapterNav chapter={chapter} item={item} />
        <article className="article">
          <ArticleHeader
            item={item}
            eyebrow={
              item.code
                ? item.code + ' · ' + (item.type === 'Option' ? 'Optional technique' : 'Check')
                : 'Skill ' + place + ' / ' + chapter.ids.length + ' · ' + item.type
            }
          />
          {item.code ? <Rule item={item} /> : <Skill item={item} />}
          <ArticleLinks item={item} />
          <div className="complete-line">
            <MarkRead item={item} />
            <span className="mono">
              Chapter {chapter.number} · {place} / {chapter.ids.length}
            </span>
          </div>
          <Turns item={item} />
        </article>
      </div>
    </div>
  )
}
