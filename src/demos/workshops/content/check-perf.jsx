// Interactive checks for PERF rules. All data is local.
export const example1 = (n, lazy, near) => {
  const next = Math.min(n, near),
    deferred = lazy ? n - next : 0
  return {
    title:
      1 +
      n -
      deferred +
      (n === deferred ? ' image requested initially' : ' images requested initially'),
    slices: { Lead: 1, 'Later requested': n - deferred, Deferred: deferred },
    code: '<img loading="lazy" width="800" height="500" alt="River bend">',
    note:
      'This model treats ' +
      next +
      ' later images as near the viewport. Real browsers choose their own distance. Keep the lead image eager.',
  }
}

export const example2 = (type, small) => {
  const sizes = small ? [26, 36, 58] : [390, 540, 940],
    k = ['AVIF', 'WebP', 'JPEG'].indexOf(type)
  return {
    title: type + ' · ' + sizes[k] + ' KiB for this sample',
    bars: { AVIF: sizes[0], WebP: sizes[1], JPEG: sizes[2] },
    unit: ' KiB',
    metrics: { Source: small ? '640px derivative' : '3000px original' },
    note: 'These are illustrative measurements for one photo. Compare visual detail at the actual display size before choosing a file.',
  }
}

export const example3 = (n, mode) => {
  const totals = { 'Per order': n + 1, Batch: 2, Join: 1 }
  return {
    title: totals[mode] + (totals[mode] === 1 ? ' database call · ' : ' database calls · ') + mode,
    bars: totals,
    unit: ' calls',
    note:
      'The first query returns ' +
      n +
      ' orders. Batching adds one lookup for the distinct customers. Also compare row counts and query duration.',
  }
}

export const example4 = (client, ok) => {
  const mode = ok ? client : 'Identity',
    size = { Brotli: 112, Gzip: 145, Identity: 480 }[mode]
  return {
    title: size + ' KiB transferred',
    code:
      'Vary: Accept-Encoding' +
      (mode === 'Identity' ? '' : '\nContent-Encoding: ' + (mode === 'Brotli' ? 'br' : 'gzip')),
    metrics: { Saved: 480 - size + ' KiB', 'Stored variant': mode },
    note: 'The sample permits uncompressed fallback. The response header must match the bytes actually supplied.',
  }
}
