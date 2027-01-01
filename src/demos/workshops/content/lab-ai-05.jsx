// Grouping and nearest neighbours · One independent export per handbook lesson.
export const example1 = (k) => {
  const near = ['Fern', 'Palm', 'Palm', 'Fern', 'Fern'].slice(0, k),
    ferns = near.filter((x) => x === 'Fern').length
  return {
    title: ferns > k / 2 ? 'Fern wins' : 'Palm wins',
    tokens: near.map((s, i) => i + 1 + ' · ' + s),
    bars: { Fern: ferns, Palm: k - ferns },
    note: 'The list is ordered from closest to farthest. Adding neighbours changes which examples get a vote.',
  }
}

export const example2 = (method, n) => {
  const w = (d) => (method === 'Equal' ? 1 : 1 / d),
    a = w(n),
    b = w(4) + w(5)
  return {
    title: a > b ? 'Linen has more weight' : 'Wool has more weight',
    table: [
      ['Fabric', 'Distance', 'Vote'],
      ...[
        [n, 'Linen'],
        [4, 'Wool'],
        [5, 'Wool'],
      ].map(([d, f]) => [f, d, w(d).toFixed(2)]),
    ],
    metrics: { Linen: a.toFixed(2), Wool: b.toFixed(2) },
    note: 'The two wool samples share a label, so their weights add together.',
  }
}

export const example3 = ([r]) => {
  const points = [1, 3, 7, 9],
    n = points.filter((v) => v <= r).length
  return (
    <div className="w-paper">
      <b>{n ? n + ' stations in reach' : 'No stations this close'}</b>
      <svg viewBox="0 0 300 96" role="img" aria-label={n + ' stations within ' + r + ' kilometres'}>
        <rect x="16" y="16" width={r * 26} height="64" rx="8" fill="var(--wt)" />
        <path d="M16 48H276" stroke="currentColor" />
        {[0, ...points].map((x) => (
          <g key={x} transform={'translate(' + (16 + x * 26) + ' 48)'}>
            <circle r="6" fill={x <= r ? 'var(--wc)' : 'white'} stroke="currentColor" />
            <text y="24" textAnchor="middle" fontSize="12">
              {x}
            </text>
          </g>
        ))}
      </svg>
      <span className="w-note">
        {n
          ? points.filter((x) => x <= r).join(', ') + ' km along the route.'
          : 'Widen the radius to look farther away.'}
      </span>
    </div>
  )
}

export const example4 = ([p]) => {
  const centre = (12 + p) / 4
  return (
    <div className="w-paper">
      <span className="w-label">One centre update</span>
      <b className="w-head">Position {centre}</b>
      <svg viewBox="0 0 300 136" aria-label={'Four stops centred at ' + centre} role="img">
        {[2, 4, 6, p].map((x, i) => (
          <g key={i}>
            <path
              d={'M' + (20 + 13 * x) + ' ' + (18 + i * 22) + ' L' + (20 + 13 * centre) + ' 110'}
              stroke="var(--wc)"
              opacity=".5"
            />
            <circle cx={20 + 13 * x} cy={18 + i * 22} r="5" fill="var(--wc)" />
            <text x={20 + 13 * x} y={11 + i * 22} fontSize="11" textAnchor="middle">
              {x}
            </text>
          </g>
        ))}
        <path d="M20 110H280" stroke="currentColor" />
        <circle r="7" cx={20 + 13 * centre} cy="110" fill="currentColor" />
      </svg>
      <code>(2 + 4 + 6 + {p}) / 4</code>
    </div>
  )
}

export const example5 = (k) => {
  const cost = [100, 65, 32, 28, 26, 25]
  return {
    title: 'Adding group ' + k + ' saves ' + (cost[k - 2] - cost[k - 1]),
    series: cost,
    metrics: { 'Previous cost': cost[k - 2], 'Current cost': cost[k - 1] },
    note: 'The line shows example costs for one through six groups. A bend suggests a candidate, but it cannot decide the business meaning of a segment.',
  }
}

export const example6 = (a, b) => ({
  title: 'Silhouette · ' + ((b - a) / Math.max(a, b)).toFixed(2),
  bars: { 'Own topic': a, 'Nearest other topic': b },
  note:
    a < b
      ? 'The episode is closer on average to its assigned topic.'
      : a > b
        ? 'A competing topic is closer on average. Review this episode and its features.'
        : 'The episode is right on the average-distance boundary.',
})

export const example7 = (n, r) => {
  const a = [1, 2, 3, 5, 12],
    near = (x) => a.filter((y) => Math.abs(y - x) <= r),
    core = (x) => near(x).length >= n,
    role = (x) => (core(x) ? 'Core' : near(x).some(core) ? 'Border' : 'Noise')
  return {
    title: a.filter(core).length + ' core locations',
    table: [
      ['Position', 'Nearby incl. self', 'Role'],
      ...a.map((x) => [x, near(x).length, role(x)]),
    ],
    note: 'A border location can touch a core. A noise label only describes isolation at this radius and minimum count.',
  }
}

export const example8 = (h) => {
  const groups =
    h >= 8
      ? ['All ingredients']
      : [
          ...(h >= 1 ? ['Mint + basil'] : ['Mint', 'Basil']),
          ...(h >= 3 ? ['Pear + apple'] : ['Pear', 'Apple']),
        ]
  return {
    title: groups.length + (groups.length === 1 ? ' group' : ' groups'),
    tree: '8 ┬─ 1 ┬─ Mint\n  │    └─ Basil\n  └─ 3 ┬─ Pear\n       └─ Apple',
    tokens: groups,
    note:
      'This example includes merges at or below ' +
      h +
      '. Higher joins represent less similar groups under the selected linkage.',
  }
}
