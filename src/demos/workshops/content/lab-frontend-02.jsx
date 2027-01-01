// CSS layout techniques · One independent export per handbook lesson.
export const example1 = ([min, width]) => (
  <div className="w-card" style={{ width }}>
    <span className="w-mono">auto-fit · {min}px minimum</span>
    <div
      style={{
        display: 'grid',
        gap: 7,
        gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%, ' + min + 'px),1fr))',
      }}
    >
      {['Thyme', 'Dill', 'Basil', 'Chive', 'Sage', 'Parsley'].map((n, i) => (
        <div
          key={n}
          style={{
            background: ['#efe9ca', '#c5e3d6', '#f2d0af'][i % 3],
            padding: 13,
            borderRadius: 6,
          }}
        >
          <small>0{i + 1}</small>
          <div>
            <b>{n}</b>
          </div>
        </div>
      ))}
    </div>
  </div>
)

export const example2 = ([share, long]) => (
  <div className="w-card">
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: 8 }}>
      {[long ? 'Two-day letterpress and paper making workshop' : 'Press pass', 'Gallery pass'].map(
        (name, i) => (
          <div
            key={name}
            style={{
              display: 'grid',
              gridRow: 'span 3',
              gridTemplateRows: share ? 'subgrid' : 'auto auto auto',
              alignContent: 'start',
              gap: 8,
              padding: 12,
              background: 'var(--wt)',
              borderRadius: 8,
            }}
          >
            <b>{name}</b>
            <div style={{ fontSize: 22 }}>{i ? 18 : 65} cr</div>
            <small>{i ? 'Single entry' : 'Includes lunch'}</small>
          </div>
        ),
      )}
    </div>
    <span className="w-mono">{share ? 'grid-template-rows: subgrid' : 'Separate row sizes'}</span>
  </div>
)

export const example3 = ([lang, pad]) => {
  const ar = lang === 'Arabic'
  return (
    <div className="w-paper">
      <div
        dir={ar ? 'rtl' : 'ltr'}
        lang={ar ? 'ar' : 'en'}
        style={{
          textAlign: 'start',
          borderInlineStart: '6px solid var(--wc)',
          paddingInlineStart: pad,
        }}
      >
        <b>{ar ? 'تغيير المسار' : 'Route change'}</b>
        <p>{ar ? 'الحافلة 18 من الرصيف 3' : 'Bus 18 from platform 3'}</p>
      </div>
      <code className="w-mono">padding-inline-start: {pad}px</code>
    </div>
  )
}

export const example4 = ([shrink, width]) => {
  const name = 'expedition_notes_master_2027_edited_proof_final.pdf'
  return (
    <div className="w-paper" style={{ width }}>
      <div className="w-scroll" tabIndex={0} role="region" aria-label="File and status">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ flex: '1 1 auto', minWidth: shrink ? 0 : 'auto' }}>
            <span
              style={{
                display: 'block',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {name}
            </span>
          </span>
          <b className="w-chip" style={{ flex: 'none' }}>
            Ready
          </b>
        </div>
      </div>
      <small>min-width · {shrink ? '0' : 'auto'}</small>
      <details>
        <summary>Full filename</summary>
        <p className="w-mono">{name}</p>
      </details>
    </div>
  )
}

export const example5 = ([width, max]) => (
  <div
    style={{
      width,
      containerType: 'inline-size',
      background: '#f3e5cf',
      color: '#512d26',
      padding: 18,
      border: '1px solid #ad7754',
    }}
  >
    <span className="w-label">Friday theatre</span>
    <div
      style={{
        fontFamily: 'Georgia,serif',
        fontWeight: 700,
        fontSize: 'clamp(1.125rem, .6rem + 8cqi, ' + max / 16 + 'rem)',
        lineHeight: 1.06,
        marginBlock: 16,
      }}
    >
      Midnight at the Pier
    </div>
    <small>
      18px to {max}px at a 16px root · frame {width}px
    </small>
  </div>
)

export const example6 = ([reserve, loaded]) => (
  <figure className="w-paper" style={{ maxWidth: 320 }}>
    <div
      style={{
        aspectRatio: reserve || loaded ? '16/9' : 'auto',
        borderRadius: 8,
        background: '#e2e9ee',
        overflow: 'hidden',
      }}
    >
      {loaded ? (
        <div className="w-art" style={{ height: '100%', minHeight: 0 }} />
      ) : (
        <small style={{ padding: 5 }}>Loading landscape…</small>
      )}
    </div>
    <figcaption>
      <b>Coastal range</b>
      <div className="w-note">{reserve ? '16 : 9 reserved' : 'No reserved height'}</div>
    </figcaption>
  </figure>
)

export const example7 = ([n, h]) => (
  <div
    className="w-scroll"
    style={{
      height: h,
      width: 360,
      background: '#fff',
      border: '4px solid #29384b',
      borderRadius: 10,
    }}
    tabIndex={0}
    aria-label="Kiosk preview"
  >
    <div style={{ minHeight: '100%', display: 'grid', gridTemplateRows: 'auto 1fr auto' }}>
      <b className="w-inset">Today in the park</b>
      <ol>
        {[
          'Bird walk',
          'Pontoon tour',
          'Art trail',
          'Story time',
          'Boats',
          'Market',
          'Garden club',
          'Sketch hour',
          'Dusk walk',
          'Stargazing',
        ]
          .slice(0, n)
          .map((x) => (
            <li style={{ paddingBlock: 5 }} key={x}>
              {x}
            </li>
          ))}
      </ol>
      <div style={{ background: 'var(--wc)', color: 'white', padding: 10 }}>
        Information desk · gate 2
      </div>
    </div>
  </div>
)

export const example8 = ([mode, width]) => (
  <div className="w-paper" style={{ width }}>
    <b>Parcel label · reference</b>
    <div className="w-scroll" tabIndex={0} role="region" aria-label="Parcel reference">
      <div className="w-mono" style={{ overflowWrap: mode === 'Anywhere' ? 'anywhere' : 'normal' }}>
        TRACK20270328EASTWAREHOUSE04090815417822
      </div>
    </div>
    <span className="w-note">
      overflow-wrap: {mode.toLowerCase()} · {width}px
    </span>
  </div>
)
