// TypeScript at the boundaries · One independent export per handbook lesson.
export const example1 = (kind) => {
  const x = kind === 'Text' ? 'harbour' : kind === 'Number' ? 42 : null,
    ok = typeof x === 'string'
  return {
    title: ok ? x.toUpperCase() : 'Untitled',
    code: "function title(x: unknown) {\n  return typeof x === 'string' ? x.toUpperCase() : 'Untitled'\n}",
    metrics: {
      'Incoming value': JSON.stringify(x),
      'Unchecked method': ok ? 'Would work' : 'Would throw',
    },
    note: 'The branch tests the actual value. A type assertion by itself would add no runtime check.',
  }
}

export const example2 = ([s]) => {
  const data =
    s === 'Loading'
      ? { kind: 'loading' }
      : s === 'Ready'
        ? { kind: 'ready', seat: 'C12' }
        : { kind: 'failed', reason: 'Please retry' }
  return (
    <div className="w-paper">
      <span className="w-label">Booking state</span>
      <div className="w-card">
        {data.kind === 'loading' ? (
          <>
            <progress aria-label="Finding seats" />
            Checking availability
          </>
        ) : data.kind === 'ready' ? (
          <b className="w-head">Seat {data.seat}</b>
        ) : (
          <b className="w-error">{data.reason}</b>
        )}
      </div>
      <code>{JSON.stringify(data)}</code>
      <p className="w-note">The kind field decides which data is safe to use.</p>
    </div>
  )
}

export const example3 = (option) => {
  const n = option === 'Zero' ? 0 : option === 'Missing' ? null : 120
  return {
    title: 'Resolved delay · ' + (n ?? 300) + ' ms',
    table: [
      ['Expression', 'Output'],
      ['delay || 300', n || 300],
      ['delay ?? 300', n ?? 300],
    ],
    code: 'const delay = ' + JSON.stringify(n),
    note:
      n === 0
        ? 'Zero is a deliberate request for no delay. A truthy fallback loses it.'
        : 'The two expressions agree for this input. Select zero to see where they differ.',
  }
}

export const example4 = (added, handle) => {
  const missing = added && !handle,
    extra = !added && handle
  return {
    title: missing
      ? 'Unhandled WebP'
      : extra
        ? 'Case outside declared union'
        : 'All declared cases covered',
    code:
      "type Format = 'jpg' | 'png'" +
      (added ? " | 'webp'" : '') +
      '\n// after cases that return\nconst remaining: never = format',
    tokens: [
      'jpg ✓',
      'png ✓',
      ...(added || handle ? [missing ? 'webp missing' : extra ? 'webp extra' : 'webp ✓'] : []),
    ],
    note: 'This panel illustrates type narrowing. Run tsc --noEmit in a TypeScript project for real diagnostics.',
  }
}

export const example5 = (how) => {
  const p = how === 'Omit' ? {} : { nickname: how === 'Clear' ? null : 'River' }
  return {
    title: 'After update · ' + ('nickname' in p ? (p.nickname ?? 'No nickname') : 'Sky'),
    code: 'type Patch = { nickname?: string | null }\n' + JSON.stringify(p),
    log: ['Initial nickname · Sky', 'Intent · ' + how],
    note: 'This example defines null as clear in its own API contract. The receiver must implement the same convention.',
  }
}

export const example6 = (s) => {
  const row = { A4: 210, A5: 148 }[s]
  return {
    title: row ? row + ' mm wide' : 'Select a supported size',
    code: "const widths: Record<string, number> = { A4: 210, A5: 148 }\nconst width = widths[size]\nif (typeof width !== 'number') return 'Unknown size'",
    trail: [s, 'Dictionary', row ? 'Known width' : 'Missing key'],
    note: 'With unchecked index access diagnostics enabled, the type reminds you that the supplied key may have no stored value.',
  }
}

export const example7 = (k) => {
  const record = { title: 'Ridge', year: 2024 },
    ok = Object.hasOwn(record, k)
  return {
    title: ok ? 'Result type · ' + typeof record[k] : 'Key outside the declared type',
    code: 'function pick<T, K extends keyof T>(item: T, key: K): T[K] {\n  return item[key]\n}',
    table: [['Allowed key', 'Value'], ...Object.entries(record)],
    note: 'The example models a typed call. Browser strings still need a runtime membership check before becoming a trusted key.',
  }
}

export const example8 = (s) => {
  const key = s === 'Typo' ? 'papre' : 'paper',
    ok = s === 'Complete'
  return {
    title: ok
      ? 'Both theme keys supplied'
      : s === 'Typo'
        ? 'Unexpected key papre'
        : 'Missing key paper',
    code:
      "const palette = {\n  ink: '#1e2530'," +
      (s === 'Missing paper' ? '' : '\n  ' + key + ': [255, 252, 244],') +
      "\n} satisfies Record<'ink' | 'paper', string | [number, number, number]>",
    check: [
      ['Required keys', ok],
      ['No misspelled literal keys', s !== 'Typo'],
    ],
    note: 'This illustrates a compile-time check on an object literal. Data loaded from a file requires runtime validation as well.',
  }
}
