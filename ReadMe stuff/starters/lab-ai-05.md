[All examples](README.md) · [Chapter](../guides/lab-ai.md)

# Grouping and nearest neighbours

## Contents

[Choosing a neighbour count](#choosing-a-neighbour-count) · [Distance-weighted neighbour voting](#distance-weighted-neighbour-voting) · [Radius-based neighbourhoods](#radius-based-neighbourhoods) · [Moving a cluster centre](#moving-a-cluster-centre) · [Inspecting the elbow in cluster cost](#inspecting-the-elbow-in-cluster-cost) · [Interpreting a silhouette score](#interpreting-a-silhouette-score) · [Density clusters and isolated points](#density-clusters-and-isolated-points) · [Cutting a hierarchical cluster tree](#cutting-a-hierarchical-cluster-tree)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Choosing a neighbour count

<!-- entry: choosing-a-neighbour-count -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node choosing-a-neighbour-count.mjs
```

**File** · `choosing-a-neighbour-count.mjs`

```js
// Choosing a neighbour count
const preview = (k) => {
  const near = ['Fern', 'Palm', 'Palm', 'Fern', 'Fern'].slice(0, k),
    ferns = near.filter((x) => x === 'Fern').length
  return {
    title: ferns > k / 2 ? 'Fern wins' : 'Palm wins',
    tokens: near.map((s, i) => i + 1 + ' · ' + s),
    bars: { Fern: ferns, Palm: k - ferns },
    note: 'The list is ordered from closest to farthest. Adding neighbours changes which examples get a vote.',
  }
}

const result = preview(
  3, // Neighbours · 1–5
)
console.log(result)
```

**Apply** · Move from one to three to five neighbours and see when the winning label changes. Select k with validation data, scale relevant features consistently and define how ties are resolved for the chosen labels.

[Lesson](../guides/lab-ai.md#choosing-a-neighbour-count) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-a-neighbour-count) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/choosing-a-neighbour-count/SKILL.md) · [↑ Contents](#contents)

## Distance-weighted neighbour voting

<!-- entry: distance-weighted-neighbour-voting -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node distance-weighted-neighbour-voting.mjs
```

**File** · `distance-weighted-neighbour-voting.mjs`

```js
// Distance-weighted neighbour voting
const preview = (method, n) => {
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

const result = preview(
  "Equal", // Voting · Equal / Inverse distance
  1, // Linen distance · 1–5
)
console.log(result)
```

**Apply** · Switch weighting rules and change how far the linen match is from the sample. Compare equal weights with inverse-distance weights. Handle exact duplicates explicitly so a distance of zero is never divided into one.

[Lesson](../guides/lab-ai.md#distance-weighted-neighbour-voting) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/distance-weighted-neighbour-voting) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/distance-weighted-neighbour-voting/SKILL.md) · [↑ Contents](#contents)

## Radius-based neighbourhoods

<!-- entry: radius-based-neighbourhoods -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `radius-based-neighbourhoods.jsx`

```jsx
export const renderExample = ([r]) => {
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
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './radius-based-neighbourhoods.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([3])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Radius"} <input type="range" min={0} max={10} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
    </main>
  )
}
```

**Apply** · Reduce the radius until all stations are outside it, then try exactly three kilometres. Use a radius search in meaningful units. Add an explicit behaviour for no neighbours and measure how often it occurs.

[Lesson](../guides/lab-ai.md#radius-based-neighbourhoods) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/radius-based-neighbourhoods) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/radius-based-neighbourhoods/SKILL.md) · [↑ Contents](#contents)

## Moving a cluster centre

<!-- entry: moving-a-cluster-centre -->

**Setup** · Use a React scratch app with JSX support. Place both files in src and copy scene.css from this lesson’s example ZIP or https://github.com/Laabh-Gupta/ai-assisted-development-handbook/blob/main/src/demos/workshops/scene.css into the same folder. Run the commands from the app root.

```sh
# In a Vite React scratch app with the sample files in src
npm install
npm run dev
```

**File** · `moving-a-cluster-centre.jsx`

```jsx
export const renderExample = ([p]) => {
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
```

**Usage** · `App.jsx`

```jsx
import { useId, useState } from 'react'
import { renderExample } from './moving-a-cluster-centre.jsx'
import './scene.css'

export default function App() {
  const uid = useId()
  const [values, update] = useState([8])
  function set(index, value) {
    update(current => current.map((v, i) => i === index ? (typeof value === "function" ? value(v) : value) : v))
  }
  return (
    <main>
      <div className="w-scene">{renderExample(values, set, uid)}</div>
      <label>{"Fourth stop"} <input type="range" min={0} max={20} step={1} value={values[0]} onChange={e => set(0, Number(e.target.value))} />{values[0]}</label>
    </main>
  )
}
```

**Apply** · Drag the fourth stop to the right and follow the centre marker. Calculate each coordinate mean for the assigned points, then reassign to the nearest centre. Handle empty groups in the chosen implementation.

[Lesson](../guides/lab-ai.md#moving-a-cluster-centre) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/moving-a-cluster-centre) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/moving-a-cluster-centre/SKILL.md) · [↑ Contents](#contents)

## Inspecting the elbow in cluster cost

<!-- entry: inspecting-the-elbow-in-cluster-cost -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node inspecting-the-elbow-in-cluster-cost.mjs
```

**File** · `inspecting-the-elbow-in-cluster-cost.mjs`

```js
// Inspecting the elbow in cluster cost
const preview = (k) => {
  const cost = [100, 65, 32, 28, 26, 25]
  return {
    title: 'Adding group ' + k + ' saves ' + (cost[k - 2] - cost[k - 1]),
    series: cost,
    metrics: { 'Previous cost': cost[k - 2], 'Current cost': cost[k - 1] },
    note: 'The line shows example costs for one through six groups. A bend suggests a candidate, but it cannot decide the business meaning of a segment.',
  }
}

const result = preview(
  3, // Groups · 2–6
)
console.log(result)
```

**Apply** · Add one group at a time and watch the drop in the fitted cost. Fit several values of k with repeat initialisations on the same features. Plot inertia and inspect group meanings and stability before choosing.

[Lesson](../guides/lab-ai.md#inspecting-the-elbow-in-cluster-cost) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/inspecting-the-elbow-in-cluster-cost) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/inspecting-the-elbow-in-cluster-cost/SKILL.md) · [↑ Contents](#contents)

## Interpreting a silhouette score

<!-- entry: interpreting-a-silhouette-score -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node interpreting-a-silhouette-score.mjs
```

**File** · `interpreting-a-silhouette-score.mjs`

```js
// Interpreting a silhouette score
const preview = (a, b) => ({
  title: 'Silhouette · ' + ((b - a) / Math.max(a, b)).toFixed(2),
  bars: { 'Own topic': a, 'Nearest other topic': b },
  note:
    a < b
      ? 'The episode is closer on average to its assigned topic.'
      : a > b
        ? 'A competing topic is closer on average. Review this episode and its features.'
        : 'The episode is right on the average-distance boundary.',
})

const result = preview(
  2, // Within group · 1–10
  4, // Closest other group · 1–10
)
console.log(result)
```

**Apply** · Raise the distance to its own topic until the alternative is closer. For a point in a nonsingleton cluster calculate the gap between those two averages divided by the larger one. Check distributions as well as means.

[Lesson](../guides/lab-ai.md#interpreting-a-silhouette-score) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/interpreting-a-silhouette-score) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/interpreting-a-silhouette-score/SKILL.md) · [↑ Contents](#contents)

## Density clusters and isolated points

<!-- entry: density-clusters-and-isolated-points -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node density-clusters-and-isolated-points.mjs
```

**File** · `density-clusters-and-isolated-points.mjs`

```js
// Density clusters and isolated points
const preview = (n, r) => {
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

const result = preview(
  3, // Minimum samples · 2–5
  2, // Radius · 1–4
)
console.log(result)
```

**Apply** · Change the minimum count and compare the labels at the edge of the busy area. Set a distance scale and minimum samples for DBSCAN. Inspect core, border and noise labels after scaling the coordinates appropriately.

[Lesson](../guides/lab-ai.md#density-clusters-and-isolated-points) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/density-clusters-and-isolated-points) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/density-clusters-and-isolated-points/SKILL.md) · [↑ Contents](#contents)

## Cutting a hierarchical cluster tree

<!-- entry: cutting-a-hierarchical-cluster-tree -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node cutting-a-hierarchical-cluster-tree.mjs
```

**File** · `cutting-a-hierarchical-cluster-tree.mjs`

```js
// Cutting a hierarchical cluster tree
const preview = (h) => {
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

const result = preview(
  3, // Merge height · 0–9
)
console.log(result)
```

**Apply** · Raise the cut past each merge height and compare the surviving ingredient groups. Record merge distances and the linkage method. Choose a threshold and inspect the labels it produces on representative items.

[Lesson](../guides/lab-ai.md#cutting-a-hierarchical-cluster-tree) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/cutting-a-hierarchical-cluster-tree) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/cutting-a-hierarchical-cluster-tree/SKILL.md) · [↑ Contents](#contents)
