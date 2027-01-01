[All examples](README.md) · [Chapter](../guides/lab-ai.md)

# Retrieval quality

## Contents

[Choosing how many results to retrieve](#choosing-how-many-results-to-retrieve) · [Reciprocal rank of the first good answer](#reciprocal-rank-of-the-first-good-answer) · [Average precision over several good matches](#average-precision-over-several-good-matches) · [Graded relevance and discounted gain](#graded-relevance-and-discounted-gain) · [Collapsing repeated documents in results](#collapsing-repeated-documents-in-results) · [Coverage of relevance judgements](#coverage-of-relevance-judgements) · [Recall of a candidate shortlist](#recall-of-a-candidate-shortlist) · [Comparing rankings query by query](#comparing-rankings-query-by-query)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Choosing how many results to retrieve

<!-- entry: choosing-how-many-results-to-retrieve -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node choosing-how-many-results-to-retrieve.mjs
```

**File** · `choosing-how-many-results-to-retrieve.mjs`

```js
// Choosing how many results to retrieve
const preview = (k) => {
  const a = ['Setup', 'Glazing', 'Studio hours', 'Firing', 'Maintenance', 'Classes'].slice(0, k),
    rel = ['Setup', 'Firing', 'Maintenance'],
    n = a.filter((x) => rel.includes(x)).length
  return {
    title: n + ' of 3 relevant pages found',
    list: a.map((x) => x + (rel.includes(x) ? ' · useful' : ' · unrelated')),
    metrics: {
      Precision: Math.round((100 * n) / k) + '%',
      Recall: Math.round((100 * n) / 3) + '%',
    },
    note: 'The relevance labels are fixed for this question. More context helps only when it brings useful evidence.',
  }
}

const result = preview(
  2, // Results to keep · 1–6
)
console.log(result)
```

**Apply** · Expand the list until you find the final useful page. Inspect the extra pages included. Label relevant documents for a representative set of questions. Compare precision and recall at each cutoff alongside context length.

[Lesson](../guides/lab-ai.md#choosing-how-many-results-to-retrieve) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-how-many-results-to-retrieve) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/choosing-how-many-results-to-retrieve/SKILL.md) · [↑ Contents](#contents)

## Reciprocal rank of the first good answer

<!-- entry: reciprocal-rank-of-the-first-good-answer -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node reciprocal-rank-of-the-first-good-answer.mjs
```

**File** · `reciprocal-rank-of-the-first-good-answer.mjs`

```js
// Reciprocal rank of the first good answer
const preview = (p) => ({
  title: 'Reciprocal rank · ' + (p <= 5 ? 1 / p : 0).toFixed(3),
  list: Array.from({ length: 5 }, (_, i) =>
    i + 1 === p
      ? 'Room booking guide ✓'
      : ['Campus map', 'Room photos', 'Team list', 'Cafe menu', 'Visitor pass'][i],
  ),
  note: 'Only the first five positions count in this task. The first answer that works ends the search.',
})

const result = preview(
  3, // Correct page rank · 1–6
)
console.log(result)
```

**Apply** · Move the correct page down the list or beyond the first five positions. Score each query as one divided by the first relevant rank, or zero for a miss within the cutoff. Average over all queries to obtain MRR.

[Lesson](../guides/lab-ai.md#reciprocal-rank-of-the-first-good-answer) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reciprocal-rank-of-the-first-good-answer) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reciprocal-rank-of-the-first-good-answer/SKILL.md) · [↑ Contents](#contents)

## Average precision over several good matches

<!-- entry: average-precision-over-several-good-matches -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node average-precision-over-several-good-matches.mjs
```

**File** · `average-precision-over-several-good-matches.mjs`

```js
// Average precision over several good matches
const preview = (o) => {
  const hits = o === 'Scattered' ? [1, 3, 5] : o === 'One missing' ? [1, 2] : [1, 2, 3],
    credit = hits.map((r, i) => (i + 1) / r)
  return {
    title: 'Average precision · ' + (credit.reduce((a, b) => a + b, 0) / 3).toFixed(3),
    table: [['Useful rank', 'Precision there'], ...hits.map((r, i) => [r, i + 1 + ' / ' + r])],
    note: 'There are three known useful reports. Any missing report contributes zero to this calculation.',
  }
}

const result = preview(
  "Scattered", // Ordering · Scattered / One missing / Best first
)
console.log(result)
```

**Apply** · Switch ordering patterns and inspect the credit awarded at each useful rank. Sum precision at the ranks of relevant hits and divide by the total number of known relevant items, including relevant misses in this convention.

[Lesson](../guides/lab-ai.md#average-precision-over-several-good-matches) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/average-precision-over-several-good-matches) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/average-precision-over-several-good-matches/SKILL.md) · [↑ Contents](#contents)

## Graded relevance and discounted gain

<!-- entry: graded-relevance-and-discounted-gain -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node graded-relevance-and-discounted-gain.mjs
```

**File** · `graded-relevance-and-discounted-gain.mjs`

```js
// Graded relevance and discounted gain
const preview = (first) => {
  const grades = { Recipe: 3, Tip: 1, Advert: 0 },
    a =
      first === 'Recipe'
        ? ['Recipe', 'Tip', 'Advert']
        : first === 'Tip'
          ? ['Tip', 'Recipe', 'Advert']
          : ['Advert', 'Tip', 'Recipe'],
    g = a.map((x, i) => grades[x] / Math.log2(i + 2))
  return {
    title: 'nDCG at 3 · ' + (g.reduce((s, x) => s + x, 0) / (3 + 1 / Math.log2(3))).toFixed(3),
    table: [['Result', 'Grade', 'Credit'], ...a.map((x, i) => [x, grades[x], g[i].toFixed(2)])],
    note: 'This example uses linear gains. Keep the gain formula consistent when comparing systems.',
  }
}

const result = preview(
  "Tip", // First result · Tip / Advert / Recipe
)
console.log(result)
```

**Apply** · Move the recipe between first and last and examine how much weight each item receives. Define stable relevance grades. Sum each linear grade divided by log base two of rank plus one and normalise by the best possible order for the same pool.

[Lesson](../guides/lab-ai.md#graded-relevance-and-discounted-gain) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/graded-relevance-and-discounted-gain) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/graded-relevance-and-discounted-gain/SKILL.md) · [↑ Contents](#contents)

## Collapsing repeated documents in results

<!-- entry: collapsing-repeated-documents-in-results -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node collapsing-repeated-documents-in-results.mjs
```

**File** · `collapsing-repeated-documents-in-results.mjs`

```js
// Collapsing repeated documents in results
const preview = (group) => {
  const pool = ['A1', 'A2', 'A3', 'B1', 'C1'],
    kept = pool.filter((x, i) => !group || pool.findIndex((y) => y[0] === x[0]) === i).slice(0, 3)
  return {
    title: new Set(kept.map((x) => x[0])).size + ' distinct sources',
    trail: kept.map((x) => x + ' · ' + { A: 'Leaflet', B: 'Bus times', C: 'Park map' }[x[0]]),
    code: 'Candidates · ' + pool.join('  '),
    note: 'Source diversity increases coverage here. Preserve multiple passages when the answer truly depends on them.',
  }
}

const result = preview(
  false, // Group by source
)
console.log(result)
```

**Apply** · Enable one result per parent and inspect the three displayed sources. Retrieve a wider candidate pool and keep the top passage for each parent ID until the shortlist fills. Validate against questions that need several passages from one source.

[Lesson](../guides/lab-ai.md#collapsing-repeated-documents-in-results) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/collapsing-repeated-documents-in-results) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/collapsing-repeated-documents-in-results/SKILL.md) · [↑ Contents](#contents)

## Coverage of relevance judgements

<!-- entry: coverage-of-relevance-judgements -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node coverage-of-relevance-judgements.mjs
```

**File** · `coverage-of-relevance-judgements.mjs`

```js
// Coverage of relevance judgements
const preview = (state) => {
  const yes = 2 + Number(state === 'Relevant'),
    no = 1 + Number(state === 'Irrelevant'),
    unknown = 5 - yes - no
  return {
    title: 'Judged coverage · ' + (5 - unknown) * 20 + '%',
    slices: { Relevant: yes, Irrelevant: no, Unjudged: unknown },
    metrics: {
      'Lowest possible precision': yes * 20 + '%',
      'Highest possible precision': (yes + unknown) * 20 + '%',
    },
    note: 'These are bounds for the current five results. Gathering judgements narrows the uncertainty.',
  }
}

const result = preview(
  "Pending", // Additional review · Pending / Relevant / Irrelevant
)
console.log(result)
```

**Apply** · Review an additional chair and compare the lower and upper bounds of precision. Record an unjudged state separately. Pool top results from competing systems for review and report judged coverage with ranking metrics.

[Lesson](../guides/lab-ai.md#coverage-of-relevance-judgements) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/coverage-of-relevance-judgements) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/coverage-of-relevance-judgements/SKILL.md) · [↑ Contents](#contents)

## Recall of a candidate shortlist

<!-- entry: recall-of-a-candidate-shortlist -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node recall-of-a-candidate-shortlist.mjs
```

**File** · `recall-of-a-candidate-shortlist.mjs`

```js
// Recall of a candidate shortlist
const preview = (n, rerank) => {
  const inPool = n >= 7,
    hit = inPool && rerank
  return {
    title: hit ? 'Warranty guide visible' : inPool ? 'Lost at final ranking' : 'Lost at retrieval',
    trail: [
      'Initial rank 7',
      inPool ? 'In ' + n + ' candidates' : 'Outside ' + n + ' candidates',
      hit ? 'Shown at 1' : 'Missing from top 3',
    ],
    check: [
      ['Correct guide retrieved', inPool],
      ['Correct guide displayed', hit],
    ],
    note: 'This ideal reranker moves a retrieved answer to first place. A real one also needs its own evaluation.',
  }
}

const result = preview(
  5, // Candidate pool · 3–12
  true, // Ideal reranker
)
console.log(result)
```

**Apply** · Change the number of candidates and enable the ideal reranker. Trace where the answer is lost. Log the initial candidate IDs and final result IDs for labelled queries. Compare candidate recall with final hit rate before changing the ranking model.

[Lesson](../guides/lab-ai.md#recall-of-a-candidate-shortlist) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/recall-of-a-candidate-shortlist) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/recall-of-a-candidate-shortlist/SKILL.md) · [↑ Contents](#contents)

## Comparing rankings query by query

<!-- entry: comparing-rankings-query-by-query -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node comparing-rankings-query-by-query.mjs
```

**File** · `comparing-rankings-query-by-query.mjs`

```js
// Comparing rankings query by query
const preview = (name) => {
  const tasks = ['Hours', 'Directions', 'Access'],
    old = [2, 2, 1],
    next = name === 'Aggressive' ? [4, 3, 0] : [3, 2, 1],
    delta = next.map((x, i) => x - old[i])
  return {
    title: 'Net gain · ' + delta.reduce((s, x) => s + x, 0) + ' hits',
    table: [
      ['Query group', 'Old', 'New', 'Change'],
      ...tasks.map((t, i) => [t, old[i], next[i], delta[i]]),
    ],
    note:
      delta[2] < 0
        ? 'The access group has lost its only hit. Inspect that query before accepting the overall gain.'
        : 'All three groups preserved their earlier hit count or improved in this small test.',
  }
}

const result = preview(
  "Aggressive", // Candidate · Aggressive / Conservative
)
console.log(result)
```

**Apply** · Choose a candidate ranking and look for a query that got worse even as the average rose. Keep the same queries, relevance labels and cutoff for both runs. Inspect large negative differences and segment the results by task.

[Lesson](../guides/lab-ai.md#comparing-rankings-query-by-query) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/comparing-rankings-query-by-query) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/comparing-rankings-query-by-query/SKILL.md) · [↑ Contents](#contents)
