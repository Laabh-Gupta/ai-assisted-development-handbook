import { useId, useRef, useState } from 'react'
import { Terminal, CodeXml, MessageSquareText, Plus } from 'lucide-react'
import { CopyButton, Inline } from './shared'
import { buildPrompt, parseStarters, ruleExample } from './prompts'
import './styles/prompt.css'

// React.lazy creates one panel per source file. Parse the file once and share it
// across articles in the same section. Each article keeps its own input state.
export function makePromptPanel(file, markdown) {
  const starters = parseStarters({ [file]: markdown })
  return function PromptPanel({ item, companion }) {
    return <ProjectPrompt item={item} companion={companion} starter={starters.get(item.id)} />
  }
}

const tabs = [
  { name: 'Commands', icon: Terminal },
  { name: 'Code', icon: CodeXml },
  { name: 'Prompt', icon: MessageSquareText },
]

// Preserve the exact clipboard text, even when highlighting headings and fences.
function Preview({ text }) {
  return text.split(/(^```\w*\n[\s\S]*?^```$|^#{1,3} .+$)/gm).map((part, i) => {
    if (i % 2 === 0) return part
    return part.startsWith('```') ? (
      <span key={i} className="preview-code">
        {part}
      </span>
    ) : (
      <strong key={i}>{part}</strong>
    )
  })
}

function Sample({ label, kind, text }) {
  return (
    <div className="sample-block">
      <div className="sample-bar">
        <span>{label}</span>
        {kind ? (
          <CopyButton text={text} kind={kind} />
        ) : (
          <span>{text.length.toLocaleString('en')} characters</span>
        )}
      </div>
      <pre tabIndex={0} aria-label={label} className={kind || 'prompt-preview'}>
        <code>{kind ? text : <Preview text={text} />}</code>
      </pre>
    </div>
  )
}

function ProjectPrompt({ item, companion, starter }) {
  const key = useId()
  const buttons = useRef([])
  const [selected, setSelected] = useState(0)
  const [context, setContext] = useState('')
  const prompt = buildPrompt(item, starter, context, companion)
  const short = ruleExample(item, starter, context)
  const examples = [
    { label: 'Terminal', kind: 'commands', text: starter.commands, note: starter.setup },
    { label: starter.file, kind: 'code', text: starter.code, note: starter.apply },
    { label: 'Full prompt', text: prompt },
  ]
  function move(event) {
    const index = {
      ArrowRight: (selected + 1) % tabs.length,
      ArrowLeft: (selected + tabs.length - 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key]
    if (!Number.isInteger(index)) return
    event.preventDefault()
    setSelected(index)
    buttons.current[index].focus()
  }
  return (
    <section className="prompt" aria-labelledby={key}>
      <div className="prompt-head">
        <div>
          <h2 id={key}>Use in your project</h2>
          <p>Copy the commands, code and checks together in one prompt.</p>
        </div>
        <CopyButton text={prompt} primary />
      </div>
      {short && (
        <div className="rule-prompt">
          <div className="rule-prompt-head">
            <strong>Example prompt for AI</strong>
            <CopyButton text={short} kind="example prompt" />
          </div>
          <p>{item.prompt}</p>
          <details>
            <summary>Preview what you’ll copy</summary>
            <pre tabIndex={0} aria-label="Example implementation prompt">
              {short}
            </pre>
          </details>
        </div>
      )}
      <div role="tablist" aria-label="Implementation details" className="prompt-tabs">
        {tabs.map(({ name, icon: Icon }, i) => (
          <button
            key={name}
            type="button"
            role="tab"
            id={key + '-tab-' + i}
            aria-selected={i === selected}
            aria-controls={key + '-panel-' + i}
            tabIndex={i === selected ? 0 : -1}
            ref={(button) => {
              buttons.current[i] = button
            }}
            onKeyDown={move}
            onClick={() => setSelected(i)}
          >
            <Icon size={16} />
            {name}
          </button>
        ))}
      </div>
      {examples.map(({ label, kind, text, note }, i) => (
        <div
          key={label}
          id={key + '-panel-' + i}
          role="tabpanel"
          aria-labelledby={key + '-tab-' + i}
          hidden={selected !== i}
          tabIndex={0}
        >
          {note && (
            <p>
              <Inline>{note}</Inline>
            </p>
          )}
          {kind === 'commands' && (
            <p className="starter-file">
              <CodeXml size={16} />
              <span>
                Example file{' '}
                <button
                  type="button"
                  onClick={() => {
                    setSelected(1)
                    buttons.current[1].focus()
                  }}
                >
                  {starter.file}
                </button>
              </span>
            </p>
          )}
          <Sample label={label} kind={kind} text={text} />
          {kind === 'code' && starter.usage && (
            <>
              <p className="usage-note">Try it in a sandbox with both files in the same folder.</p>
              <Sample label={starter.usage.file} kind="usage" text={starter.usage.code} />
            </>
          )}
        </div>
      ))}
      <details className="add-context">
        <summary>
          <Plus size={16} /> {context.trim() ? 'Edit project context' : 'Add project context'}
          <span>{context.trim() ? 'Included' : 'Optional'}</span>
        </summary>
        <label htmlFor={key + '-context'}>Stack, target file and constraints</label>
        <textarea
          id={key + '-context'}
          rows={3}
          placeholder="For example, React with TypeScript in src/pages/Orders.tsx. Reuse our existing components."
          value={context}
          onChange={(event) => setContext(event.target.value)}
          aria-describedby={key + '-note'}
        />
        <p id={key + '-note'}>
          {item.code ? 'Included in both prompts on this page.' : 'Added only to this prompt.'} Keep
          credentials and personal data out.
        </p>
      </details>
    </section>
  )
}
