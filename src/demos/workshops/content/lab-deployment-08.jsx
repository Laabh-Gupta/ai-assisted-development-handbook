// Container operations · One independent export per handbook lesson.
export const example1 = (target) => ({
  title: target === '3000' ? 'Preview reachable' : 'No listener at target',
  trail: ['localhost:8080', 'Container :' + target, 'App :3000'],
  code: '-p 127.0.0.1:8080:' + target,
  note: 'The app here listens on the container network interface. The example models local IPv4 publishing only.',
})

export const example2 = (kind, action) => {
  const keep = kind === 'Named volume' || action === 'Restart'
  return {
    title: keep ? 'Note still present' : 'New layer is empty',
    tree: 'journal.txt\n└─ ' + kind + '\n   └─ ' + action + ' → ' + (keep ? 'one note' : 'no note'),
    check: [['Survives replacement in this setup', kind === 'Named volume']],
    note: 'The volume is assumed to be retained and mounted at the same path. A separate backup is needed for accidental loss or corruption.',
  }
}

export const example3 = (mount, logo) => ({
  title: mount ? 'Host view active' : 'Image view active',
  before: 'Image · cover.svg, map.svg',
  after: mount
    ? logo
      ? 'Visible · logo.svg'
      : 'Visible · empty directory'
    : 'Visible · cover.svg, map.svg',
  code: 'Target directory · /app/assets',
  note: 'A bind mount obscures the underlying directory for this running container. The built-in illustrations remain in the original image.',
})

export const example4 = (b) => {
  const used = 120 + b
  return {
    title: used > 256 ? used - 256 + ' MiB beyond allowance' : 256 - used + ' MiB remaining',
    bars: { Demand: used, Limit: 256 },
    unit: ' MiB',
    metrics: { Baseline: '120 MiB', Buffer: b + ' MiB' },
    note: 'This additive estimate highlights a possible peak. Actual memory accounting, reclamation and enforcement depend on the host configuration.',
  }
}

export const example5 = (p, e) => {
  const restart = p === 'Always' || (p === 'On failure' && e === 'Failure')
  return {
    title: restart ? 'Restart attempted' : 'Container stays stopped',
    trail: ['Running', 'Exit ' + (e === 'Failure' ? 1 : 0), restart ? 'Start again' : 'Stopped'],
    check: [['Successful run will stay finished', p !== 'Always']],
    note: 'This assumes the policy is active, the daemon stays running, the stop was not manual and any retry budget remains available.',
  }
}

export const example6 = (s) => {
  const args = s === 'None' ? ['--format', 'pdf'] : s === 'SVG' ? ['--format', 'svg'] : ['--help']
  return {
    title: 'renderer ' + args.join(' '),
    code: 'ENTRYPOINT ["renderer"]\nCMD ["--format", "pdf"]',
    tokens: ['renderer', ...args],
    note: 'This model uses exec form and no entrypoint override. Shell-form instructions and wrapper scripts need separate inspection.',
  }
}

export const example7 = (where) => {
  const file = where === 'File only'
  return {
    title: file ? 'No stream messages' : 'Two stream messages',
    table: [
      ['Event', 'Destination'],
      ['Finished', file ? 'app.log' : 'stdout'],
      ['Skipped blank', file ? 'app.log' : where === 'Split streams' ? 'stderr' : 'stdout'],
    ],
    code: 'docker logs sample-converter',
    note: 'This example assumes a driver that makes the collected streams available locally. A separate file needs its own collection path.',
  }
}

export const example8 = (g, reach) => ({
  title: reach
    ? g > 6
      ? 'Cleanup finishes'
      : g === 6
        ? 'No timing margin'
        : 'Cleanup window too short'
    : 'App misses stop signal',
  bars: { 'Available grace': g, 'Cleanup required': 6 },
  unit: ' s',
  log: [
    '0s · Runtime signals main process',
    reach ? '0s · Cleanup begins' : 'Wrapper does not forward signal',
    reach && g > 6 ? '6s · Clean exit' : g + 's · Force-stop boundary',
  ],
  note: 'The model uses a six-second cleanup target. In practice include variability and verify the actual stop signal and process tree.',
})
