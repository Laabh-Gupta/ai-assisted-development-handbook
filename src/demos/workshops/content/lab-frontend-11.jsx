// Loading page resources · One independent export per handbook lesson.
export const example1 = (preload, delay) => {
  const start = preload ? 0 : delay
  return {
    title: 'Pattern ready at ' + (start + 220) + ' ms',
    bars: { 'Discovered via CSS': delay + 220, 'With early hint': 220 },
    unit: ' ms',
    code: preload
      ? '<link rel="preload" as="image" href="/pattern.webp">'
      : 'background-image: url(/pattern.webp)',
    note: 'The example assumes a 220 ms transfer and enough bandwidth. An early hint can also compete with other page resources.',
  }
}

export const example2 = (mode, path) => ({
  title: path && mode === 'Anonymous' ? 'Eligible for reuse' : 'Possible extra request',
  check: [
    ['Font URL matches CSS', path],
    ['Anonymous CORS mode matches', mode === 'Anonymous'],
  ],
  code:
    '<link rel="preload" href="/' +
    (path ? 'sign' : 'label') +
    '.woff2" as="font" type="font/woff2"' +
    (mode === 'Anonymous' ? ' crossorigin' : '') +
    '>',
  note: 'The CSS uses /sign.woff2. Matching request metadata is necessary, and actual reuse still needs a network check.',
})

export const example3 = (d, c, used) => ({
  title: (used ? Math.min(d, c) : 0) + ' ms possible overlap',
  bars: {
    'Setup duration': c,
    'Early time available': d,
    'Remaining wait': used ? Math.max(c - d, 0) : 0,
  },
  unit: ' ms',
  code: '<link rel="preconnect" href="https://images.example">',
  note: used
    ? 'This cold-connection model excludes transfer time and assumes compatible requests.'
    : 'The page never uses this origin. Remove the speculative connection.',
})

export const example4 = (mode, a, b) => {
  const order = mode === 'async' && a > b ? ['Plugin', 'Base'] : ['Base', 'Plugin']
  return {
    title: order[0] === 'Plugin' ? 'Dependency missing' : 'Base executes first',
    trail: order,
    bars: { Base: a, Plugin: b },
    unit: ' ms',
    note:
      mode === 'defer'
        ? 'The two classic scripts execute in document order after parsing.'
        : 'This simplified trace assumes the first download to finish runs first. Equal times do not guarantee order.',
  }
}

export const example5 = (split, opened) => {
  const start = split ? 95 : 385,
    later = opened && split ? 290 : 0
  return {
    title: start + later + ' KiB for this visit',
    slices: { Initial: start, 'On demand': later },
    unit: ' KiB',
    code: split
      ? 'const editor = await import("./editor.js")'
      : 'import * as editor from "./editor.js"',
    note: 'The sizes are fictional. A split shifts some work to first use, so check both the initial page and the time to edit.',
  }
}

export const example6 = (url, match) => {
  const b =
      url === 'Different suffix'
        ? '/mark.svg?v=2'
        : url === 'Same path'
          ? '/mark.svg?v=1'
          : '/logo.svg',
    same = b === '/mark.svg?v=1'
  return {
    title:
      same && !match
        ? 'Cache identity conflict'
        : same
          ? 'One reusable URL'
          : match
            ? 'Duplicate content candidate'
            : 'Distinct assets',
    table: [
      ['Component', 'Source'],
      ['Header', '/mark.svg?v=1'],
      ['Receipt', b],
    ],
    note: !match
      ? 'Give different file contents distinct immutable identities.'
      : same
        ? 'Both components can use one cacheable response.'
        : 'Confirm equal contents and request options before unifying the references.',
  }
}

export const example7 = ([display, state]) => {
  const hide = display === 'block' && state === 'Waiting'
  return (
    <div className="w-paper">
      <span className="w-label">Type preview · {display}</span>
      <div style={{ background: 'var(--wt)', padding: 14, borderRadius: 7 }}>
        <div
          style={{
            visibility: hide ? 'hidden' : 'visible',
            fontFamily: state === 'Loaded' ? 'Georgia,serif' : 'Arial,sans-serif',
            fontWeight: 700,
            fontSize: 29,
            lineHeight: 1.1,
          }}
        >
          Concerts by candlelight
        </div>
      </div>
      <small>
        {hide
          ? 'At the start of a block period'
          : state === 'Loaded'
            ? 'Display face available'
            : 'Readable fallback'}{' '}
        · simulated font state
      </small>
    </div>
  )
}

export const example8 = (n, share, outcome) => ({
  title: (share ? 1 : n) + (share || n === 1 ? ' initialisation run' : ' initialisation runs'),
  metrics: {
    Consumers: n,
    'Pending operations': share ? 1 : n,
    'Keep result': outcome === 'Ready' ? 'Yes' : 'No',
  },
  trail: [
    'Open panel',
    share ? 'Await shared task' : 'Start per caller',
    outcome === 'Ready' ? 'Show chart' : 'Clear failed entry',
  ],
  note: 'Native imports already cache modules. This exercise counts additional application setup such as building a chart index.',
})
