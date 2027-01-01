// Formatting for different locales · One independent export per handbook lesson.
export const example1 = ([locale, n]) => {
  const total = n * 1000000 + 345678
  return (
    <div className="w-paper">
      <span className="w-label">City population · {locale}</span>
      <div className="w-number" lang={locale}>
        {new Intl.NumberFormat(locale).format(total)}
      </div>
      <span className="w-mono">Raw value · {total}</span>
    </div>
  )
}

export const example2 = (currency, locale) => {
  const nf = new Intl.NumberFormat(locale, { style: 'currency', currency })
  return {
    title: nf.format(1250.75),
    metrics: {
      Currency: currency,
      Locale: locale,
      'Default maximum decimals': nf.resolvedOptions().maximumFractionDigits,
    },
    code:
      'new Intl.NumberFormat("' +
      locale +
      '", { style: "currency", currency: "' +
      currency +
      '" })',
    note: 'Each preview starts with 1250.75 units. This example changes the formatting only. It performs no exchange-rate calculation.',
  }
}

export const example3 = (language, n) => {
  const pl = language === 'Polish',
    rule = new Intl.PluralRules(pl ? 'pl' : 'en').select(n),
    labels = pl
      ? { one: 'zdjęcie', few: 'zdjęcia', many: 'zdjęć', other: 'zdjęcia' }
      : { one: 'photo', other: 'photos' }
  return {
    title: n + ' ' + labels[rule],
    tokens: Object.entries(labels).map(([key, v]) => key + ' · ' + v),
    note:
      'Selected plural category · ' +
      rule +
      '. The formatter supplies the category. The application supplies the words.',
  }
}

export const example4 = ([locale]) => {
  const names = ['Östen', 'Anna', 'Åsa', 'Zoe', 'Otto', 'Änne'],
    ordered = [...names].sort(new Intl.Collator(locale).compare)
  return (
    <div className="w-paper">
      <b>Recital directory · {locale}</b>
      {ordered.map((name, i) => (
        <div key={name} className={name === 'Östen' ? 'w-inset' : 'w-line'}>
          <span>
            {i + 1} · {name}
          </span>
        </div>
      ))}
    </div>
  )
}

export const example5 = ([diff, locale, auto]) => (
  <div className="w-paper">
    <b>Exhibition opening</b>
    <div className="w-head" lang={locale}>
      {new Intl.RelativeTimeFormat(locale, { numeric: auto ? 'auto' : 'always' }).format(
        diff,
        'day',
      )}
    </div>
    <div className="w-row" style={{ gap: 3 }}>
      {Array.from({ length: 11 }, (_, i) => (
        <span
          key={i}
          title={String(i - 5)}
          style={{
            height: i === 5 ? 28 : 17,
            flex: 1,
            borderRadius: 4,
            background: i - 5 === diff ? 'var(--wc)' : 'var(--wt)',
          }}
        />
      ))}
    </div>
    <small>
      Offset · {diff} days · {locale}
    </small>
  </div>
)

export const example6 = (locale, count, one) => {
  const stops = ['Oslo', 'Bergen', 'Flåm', 'Voss'].slice(0, count),
    fmt = new Intl.ListFormat(locale, { type: one ? 'disjunction' : 'conjunction', style: 'long' })
  return {
    title: one ? 'Choose a destination' : 'All route stops',
    quote: fmt.format(stops),
    tokens: fmt
      .formatToParts(stops)
      .map((p) => (p.type === 'literal' ? '“' + p.value + '”' : p.value)),
    note:
      'The quoted fragments show where the formatter inserts punctuation or connecting words for ' +
      locale +
      '.',
  }
}

export const example7 = ([locale, part]) => {
  const pieces = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).formatToParts(Date.UTC(2028, 9, 9))
  return (
    <div className="w-paper">
      <span className="w-label">Studio tour · {locale}</span>
      <time className="w-head" dateTime="2028-10-09" lang={locale}>
        {pieces.map(({ type, value }, i) =>
          type === part ? <mark key={i}>{value}</mark> : <span key={i}>{value}</span>,
        )}
      </time>
      <code className="w-mono">{pieces.map((x) => x.type).join(' / ')}</code>
    </div>
  )
}

export const example8 = (language, method) => {
  const ja = language === 'Japanese',
    line = ja ? '今日は美術館に行きます。' : 'We visit the gallery today.',
    parts =
      method === 'Spaces'
        ? line.split(' ')
        : Array.from(new Intl.Segmenter(ja ? 'ja' : 'en', { granularity: 'word' }).segment(line))
            .filter((p) => p.isWordLike)
            .map((p) => p.segment)
  return {
    title: parts.length + ' segments',
    quote: line,
    tokens: parts,
    note: 'The space split keeps punctuation attached. Language-aware boundaries can vary with the runtime’s language data.',
  }
}
