// Keyboard navigation · One independent export per handbook lesson.
export const example1 = ([n, open], set) => (
  <div className="w-paper">
    <button
      className="w-inline"
      onClick={(e) => e.currentTarget.parentElement.querySelector('h3').focus()}
    >
      Skip categories ↓
    </button>
    <div className="w-row">
      {['Local', 'Books', 'Nature', 'Craft', 'World', 'Drama'].slice(0, n).map((x) => (
        <details key={x}>
          <summary>{x}</summary>Archive · {x}
        </details>
      ))}
    </div>
    <h3 className="w-head" tabIndex={-1}>
      Record of the week
    </h3>
    <button aria-expanded={open} onClick={() => set(1, !open)}>
      Field notes · 14 May
    </button>
    {open && <p>A dawn chorus recorded from the old bridge.</p>}
  </div>
)

export const example2 = ([style, focus], set) => {
  const names = ['Normal', 'Italic', 'Bold', 'Caps']
  return (
    <div className="w-paper">
      <div
        className="w-row"
        role="toolbar"
        aria-label="Type style"
        onKeyDown={(e) => {
          const i = names.indexOf(focus),
            to = { Home: 0, End: 3, ArrowLeft: (i + 3) % 4, ArrowRight: (i + 1) % 4 }[e.key]
          if (typeof to === 'number') {
            e.preventDefault()
            e.currentTarget.children[to].focus()
          }
        }}
      >
        {names.map((x) => (
          <button
            key={x}
            tabIndex={x === focus ? 0 : -1}
            onFocus={() => set(1, x)}
            onClick={() => set(0, x)}
            aria-pressed={style === x}
          >
            {x}
          </button>
        ))}
      </div>
      <p
        style={{
          font: '28px Georgia',
          fontStyle: style === 'Italic' ? 'italic' : 'normal',
          fontWeight: style === 'Bold' ? 800 : 400,
          textTransform: style === 'Caps' ? 'uppercase' : 'none',
        }}
      >
        The curious gardener
      </p>
      <span className="w-note">Tab enters at {focus}</span>
    </div>
  )
}

export const example3 = ([open], set) => (
  <div
    className="w-paper"
    onKeyDown={(e) => {
      if (open && e.key === 'Escape') {
        e.stopPropagation()
        e.preventDefault()
        e.currentTarget.querySelector('button').focus()
        set(0, false)
      }
    }}
  >
    <div className="w-line">
      <b>Paper · A5</b>
      <button aria-expanded={open} onClick={() => set(0, !open)}>
        Size guide
      </button>
    </div>
    {open && (
      <div className="w-inset w-stack">
        <b>148 × 210 mm</b>Half of an A4 sheet.
        <button
          onClick={(e) => {
            e.currentTarget.closest('.w-paper').querySelector('button').focus()
            set(0, false)
          }}
        >
          Close guide · Esc
        </button>
      </div>
    )}
    <div className="w-rule" />
    20 invitation cards
  </div>
)

export const example4 = ([chosen], set) => (
  <div className="w-paper">
    <b>Last preview · {chosen}</b>
    {['North', 'South'].map((k, i) => (
      <div className="w-line" key={k}>
        <span>Proof 0{i + 1}</span>
        <button
          data-proof={k}
          onClick={(e) => {
            set(0, k)
            e.currentTarget.closest('.w-paper').querySelector('dialog').showModal()
          }}
        >
          Preview {k}
        </button>
      </div>
    ))}
    <dialog
      style={{
        width: 'min(300px,80vw)',
        margin: 'auto',
        padding: 20,
        borderRadius: 14,
        border: 0,
        background: 'white',
        color: '#182336',
      }}
      aria-label="Print proof"
      onClose={(e) =>
        e.currentTarget.parentElement.querySelector('[data-proof="' + chosen + '"]')?.focus()
      }
    >
      <div className="w-stack">
        <div
          className="w-art"
          style={{ filter: chosen === 'South' ? 'hue-rotate(105deg)' : 'none' }}
        />
        Proof · {chosen}
        <button onClick={(e) => e.currentTarget.closest('dialog').close()}>Return to queue</button>
      </div>
    </dialog>
  </div>
)

export const example5 = ([on, flag], set) => (
  <div className="w-paper">
    <button
      onClick={() => set(1, !flag)}
      onKeyDown={(e) => {
        if (
          on &&
          e.key.toLowerCase() === 'f' &&
          !e.nativeEvent.isComposing &&
          !e.repeat &&
          !e.altKey &&
          !e.ctrlKey &&
          !e.metaKey &&
          !e.shiftKey
        ) {
          e.stopPropagation()
          e.preventDefault()
          set(1, !flag)
        }
      }}
      aria-pressed={flag}
    >
      Take 12 · {flag ? 'Flagged' : 'Flag take'}
      {on ? ' [F]' : ''}
    </button>
    <label>
      Note
      <input placeholder="Faint light…" />
    </label>
    <span className="w-note">
      {on ? 'F works on the clip button only.' : 'Use the clip button directly.'}
    </span>
  </div>
)

export const example6 = ([plant, spot], set) => (
  <div className="w-paper">
    <b>Greenhouse beds · mint in {plant}</b>
    <div
      role="grid"
      aria-label="Beds"
      className="w-stack"
      onKeyDown={(e) => {
        const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3 }[e.key]
        if (typeof d !== 'number') return
        e.preventDefault()
        if ((d === 1 && spot % 3 === 0) || (d === -1 && spot % 3 === 1)) return
        e.currentTarget.querySelectorAll('button')[spot - 1 + d]?.focus()
      }}
    >
      {[0, 3, 6].map((k) => (
        <div
          key={k}
          role="row"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 6 }}
        >
          {[1, 2, 3].map((j) => (
            <div key={j} role="gridcell">
              <button
                style={{ width: '100%' }}
                tabIndex={k + j === spot ? 0 : -1}
                onFocus={() => set(1, k + j)}
                aria-pressed={k + j === plant}
                onClick={() => set(0, k + j)}
              >
                {k + j === plant ? 'Mint' : k + j}
              </button>
            </div>
          ))}
        </div>
      ))}
    </div>
    <span className="w-note">Tab enters at bed {spot}</span>
  </div>
)

export const example7 = ([mode, sent], set) => (
  <form
    className="w-paper"
    onSubmit={(e) => {
      e.preventDefault()
      set(1, true)
    }}
  >
    <b>{mode} to Pilar</b>
    <label>
      Draft
      {mode === 'Postcard' ? (
        <textarea rows={4} required onChange={() => set(1, false)} defaultValue="Hola Pilar," />
      ) : (
        <input required onChange={() => set(1, false)} defaultValue="Hasta mañana" />
      )}
    </label>
    <small>{mode === 'Postcard' ? 'Enter starts a new line.' : 'Enter sends this example.'}</small>
    <button className="w-cta" type="submit">
      Send preview
    </button>
    <output>{sent ? 'Preview sent locally' : 'Draft'}</output>
  </form>
)

export const example8 = ([a, b, c], set) => (
  <div className="w-paper">
    <b>Up next · {[a, b, c].filter(Boolean).length}</b>
    <div className="w-stack">
      {['News', 'Waves', 'Orchard'].map(
        (x, i) =>
          [a, b, c][i] && (
            <button
              key={x}
              onClick={(e) => {
                const el = e.currentTarget
                ;(
                  el.nextElementSibling ||
                  el.previousElementSibling ||
                  el.parentElement.nextElementSibling
                ).focus()
                set(i, false)
              }}
            >
              Remove {x}
            </button>
          ),
      )}
    </div>
    <button onClick={() => [0, 1, 2].forEach((i) => set(i, true))}>Restore queue</button>
  </div>
)
