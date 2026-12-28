import { useState } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { ArticleHeader } from './Article'
import { Crumbs, Prompt, ReadingLink, MarkRead, Dialog, CloseButton, CopyButton } from './shared'
import { byId, production } from './book'
import imageURL from '../ReadMe stuff/assets/cache.svg'
import cacheSource from '../ReadMe stuff/examples/cache_aside.py?raw'
import jobSource from '../ReadMe stuff/examples/idempotent_job.py?raw'
import testSource from '../ReadMe stuff/examples/test_examples.py?raw'

const codeFiles = {
  'cache_aside.py': cacheSource,
  'idempotent_job.py': jobSource,
  'test_examples.py': testSource,
}
export default function Recipe({ item }) {
  const [source, setSource] = useState(null)
  const filename = Object.keys(codeFiles).find(
    (file) => file !== 'test_examples.py' && item.body.includes('../examples/' + file),
  )
  const companion = filename && { file: filename, code: codeFiles[filename] }
  return (
    <div className="container reader" data-ink="production">
      <Crumbs chapter={production} leaf={item.title} />
      <article className="article recipe">
        <ArticleHeader item={item} eyebrow="Practical walkthrough" />
        <p className="lead">{item.description}</p>
        <Markdown
          remarkPlugins={[remarkGfm]}
          components={{
            img: ({ alt }) => (
              <a href={imageURL} rel="noopener" target="_blank">
                <img className="recipe-figure" src={imageURL} alt={alt} width="900" height="292" />
              </a>
            ),
            pre: ({ children }) => (
              <pre tabIndex="0" aria-label="Example command">
                {children}
              </pre>
            ),
            table: ({ children }) => (
              <div className="table-box" role="region" tabIndex="0" aria-label="Walkthrough data">
                <table>{children}</table>
              </div>
            ),
            a: ({ href, children }) => {
              const name = href?.split('/').at(-1)
              return Object.hasOwn(codeFiles, name) ? (
                <button className="text-link" onClick={() => setSource(name)}>
                  {children}
                </button>
              ) : (
                <a href={href} rel="noopener noreferrer" target="_blank">
                  {children}
                </a>
              )
            },
          }}
        >
          {item.body}
        </Markdown>
        <Prompt item={item} companion={companion} />
        <h2>Related production rules</h2>
        {item.related.map((id) => (
          <ReadingLink key={id} item={byId[id]} />
        ))}
        <div className="complete-line">
          <MarkRead item={item} />
        </div>
      </article>
      {source && (
        <Dialog label={source} close={() => setSource(null)} className="source-modal">
          <div className="modal-bar">
            <strong>{source}</strong>
            <CopyButton text={codeFiles[source]} kind="code" />
            <CloseButton onClick={() => setSource(null)} />
          </div>
          <pre tabIndex="0">
            <code>{codeFiles[source]}</code>
          </pre>
        </Dialog>
      )}
    </div>
  )
}
