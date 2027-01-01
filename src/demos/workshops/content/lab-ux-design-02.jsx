// Helping people fill forms · One independent export per handbook lesson.
export const example1 = ([team, contact], set) => {
  const fields = [
      ['Team name', team],
      ['Contact person', contact],
    ],
    missing = fields.filter((x) => !x[1].trim())
  return (
    <div className="w-paper">
      {missing.length ? (
        <div className="w-error w-stack">
          <b>
            Check {missing.length} {missing.length === 1 ? 'field' : 'fields'}
          </b>
          {missing.map(([name]) => (
            <button
              className="w-inline"
              key={name}
              onClick={(e) =>
                e.currentTarget
                  .closest('.w-paper')
                  .querySelectorAll('input')
                  [name === 'Team name' ? 0 : 1].focus()
              }
            >
              Enter {name.toLowerCase()}
            </button>
          ))}
        </div>
      ) : (
        <div className="w-ok">Both fields complete</div>
      )}
      {fields.map(([name, value], i) => (
        <label key={name}>
          {name}
          <input
            aria-invalid={!value.trim()}
            onChange={(e) => set(i, e.target.value)}
            value={value}
            maxLength={64}
          />
          {!value.trim() && <small>Enter {name.toLowerCase()}</small>}
        </label>
      ))}
    </div>
  )
}

export const example2 = ([method, shelf], set) => (
  <div className="w-paper">
    <b>Finished pottery</b>
    <label>
      Handover
      <select value={method} onChange={(e) => set(0, e.target.value)}>
        <option>Collection</option>
        <option>Delivery</option>
      </select>
    </label>
    {method === 'Collection' && (
      <label>
        Shelf number
        <input value={shelf} onChange={(e) => set(1, e.target.value)} />
      </label>
    )}
    <div className="w-inset">
      Dispatch note · {method}
      {method === 'Collection' ? ' / ' + (shelf.trim() || 'Shelf needed') : ''}
    </div>
  </div>
)

export const example3 = ([limit, name], set) => {
  const n = Array.from(
    new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(name),
  ).length
  return (
    <div className="w-paper">
      <label>
        Wall label
        <textarea
          rows={3}
          value={name}
          onChange={(e) => set(1, e.target.value)}
          aria-invalid={n > limit}
        />
      </label>
      <progress
        max={limit}
        value={Math.min(n, limit)}
        aria-label="Label space used"
        style={{ width: '100%', accentColor: 'var(--wc)' }}
      />
      <span className={n > limit ? 'w-error' : 'w-note'}>
        {n > limit ? 'Remove ' + (n - limit) : limit - n + ' left'} · {n} of {limit}
      </span>
    </div>
  )
}

export const example4 = ([step, name, finish], set) => {
  const data = { Credit: name, Finish: finish }
  return (
    <div className="w-paper">
      <b>{step === 'Review' ? 'Check your exhibition listing' : 'Edit ' + step}</b>
      {step === 'Review' ? (
        Object.entries(data).map(([k, v]) => (
          <div className="w-line" key={k}>
            <span>
              {k} · {v || 'Missing'}
            </span>
            <button className="w-inline" data-answer={k} onClick={() => set(0, k)}>
              Change {k.toLowerCase()}
            </button>
          </div>
        ))
      ) : (
        <>
          <label>
            {step}
            {step === 'Credit' ? (
              <input autoFocus value={name} onChange={(e) => set(1, e.target.value)} />
            ) : (
              <select autoFocus value={finish} onChange={(e) => set(2, e.target.value)}>
                <option>Oak</option>
                <option>Black</option>
              </select>
            )}
          </label>
          <button
            onClick={(e) => {
              const box = e.currentTarget.parentElement
              set(0, 'Review')
              requestAnimationFrame(() =>
                box.querySelector('[data-answer="' + step + '"]')?.focus(),
              )
            }}
          >
            Return to review
          </button>
        </>
      )}
    </div>
  )
}

export const example5 = ([raw], set) => {
  const v = raw.replace(/[ -]/g, ''),
    ok = /^[0-9]{6}$/.test(v)
  return (
    <div className="w-paper">
      <span className="w-label">Cloakroom · collect a coat</span>
      <label>
        Six digit ticket
        <input inputMode="numeric" value={raw} onChange={(e) => set(0, e.target.value)} />
      </label>
      {ok ? (
        <div className="w-number">{v.match(/../g).join(' ')}</div>
      ) : (
        <p className="w-error">
          {/[^0-9]/.test(v)
            ? 'Use digits, spaces or dashes.'
            : 'Enter all six digits, including any leading zeroes.'}
        </p>
      )}
    </div>
  )
}

export const example6 = ([name, short]) => (
  <div className="w-paper">
    <div
      style={{
        padding: 22,
        borderRadius: 9,
        borderTop: '14px solid var(--wc)',
        background: 'var(--wt)',
      }}
    >
      <span className="w-label">Writers week · guest</span>
      <div className="w-head" style={{ marginTop: 15 }}>
        {short.trim() || name.trim() || 'Name needed'}
      </div>
    </div>
    <div className="w-note">Full credit · {name.trim() || 'Awaiting name'}</div>
  </div>
)

export const example7 = (choice, step) => {
  const route = ['Contact', 'Stall', ...(choice === 'Needed' ? ['Power'] : []), 'Review']
  return {
    title:
      choice === 'Undecided'
        ? step + ' · length still open'
        : 'Step ' + (1 + route.indexOf(step)) + ' of ' + route.length + ' · ' + step,
    trail:
      choice === 'Undecided' ? ['Contact', 'Stall', 'Possible extra section', 'Review'] : route,
    note:
      choice === 'Undecided'
        ? 'Choose whether the stall needs power before promising a step count.'
        : 'Each section in this path counts once, including the final review.',
  }
}

export const example8 = ([extra, one, two], set) => (
  <div className="w-paper">
    <b>
      Viola desk · {extra ? 2 : 1} {extra ? 'players' : 'player'}
    </b>
    {['Lead', 'Partner'].slice(0, extra ? 2 : 1).map((part, i) => (
      <fieldset key={part} style={{ padding: 12, border: '1px solid var(--wb)' }}>
        <legend>{part}</legend>
        <label>
          Player name
          <input value={i ? two : one} onChange={(e) => set(i + 1, e.target.value)} />
        </label>
      </fieldset>
    ))}
    <button onClick={() => set(0, !extra)}>{extra ? 'Remove' : 'Add'} partner</button>
  </div>
)
