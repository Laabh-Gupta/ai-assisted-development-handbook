[All examples](README.md) · [Chapter](../guides/lab-deployment.md)

# Container operations

## Contents

[Distinguishing host and container ports](#distinguishing-host-and-container-ports) · [Choosing a persistent container volume](#choosing-a-persistent-container-volume) · [Inspecting files hidden by a bind mount](#inspecting-files-hidden-by-a-bind-mount) · [Reading container memory limits](#reading-container-memory-limits) · [Choosing a restart policy for a job](#choosing-a-restart-policy-for-a-job) · [Combining image entrypoints and default arguments](#combining-image-entrypoints-and-default-arguments) · [Finding a container’s missing output](#finding-a-containers-missing-output) · [Comparing shutdown time with a container grace period](#comparing-shutdown-time-with-a-container-grace-period)

These examples run locally. The optional skill file gives a coding assistant the goal, a worked case and a way to check the result.

## Distinguishing host and container ports

<!-- entry: distinguishing-host-and-container-ports -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node distinguishing-host-and-container-ports.mjs
```

**File** · `distinguishing-host-and-container-ports.mjs`

```js
// Distinguishing host and container ports
const preview = (target) => ({
  title: target === '3000' ? 'Preview reachable' : 'No listener at target',
  trail: ['localhost:8080', 'Container :' + target, 'App :3000'],
  code: '-p 127.0.0.1:8080:' + target,
  note: 'The app here listens on the container network interface. The example models local IPv4 publishing only.',
})

const result = preview(
  "8080", // Container target · 8080 / 3000
)
console.log(result)
```

**Apply** · Select the container-side target and inspect the address and listener. Compare the application listener with the container side of the mapping. Bind local development publishing to loopback when the service is only for this machine.

[Lesson](../guides/lab-deployment.md#distinguishing-host-and-container-ports) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/distinguishing-host-and-container-ports) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/distinguishing-host-and-container-ports/SKILL.md) · [↑ Contents](#contents)

## Choosing a persistent container volume

<!-- entry: choosing-a-persistent-container-volume -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node choosing-a-persistent-container-volume.mjs
```

**File** · `choosing-a-persistent-container-volume.mjs`

```js
// Choosing a persistent container volume
const preview = (kind, action) => {
  const keep = kind === 'Named volume' || action === 'Restart'
  return {
    title: keep ? 'Note still present' : 'New layer is empty',
    tree: 'journal.txt\n└─ ' + kind + '\n   └─ ' + action + ' → ' + (keep ? 'one note' : 'no note'),
    check: [['Survives replacement in this setup', kind === 'Named volume']],
    note: 'The volume is assumed to be retained and mounted at the same path. A separate backup is needed for accidental loss or corruption.',
  }
}

const result = preview(
  "Writable layer", // Storage · Writable layer / Named volume
  "Replace", // Action · Replace / Restart
)
console.log(result)
```

**Apply** · Switch storage types, then compare a restart with a replacement that reuses the same volume. List the application’s durable paths, mount the intended named volume there and verify a replacement using a disposable fixture. Plan backups separately.

[Lesson](../guides/lab-deployment.md#choosing-a-persistent-container-volume) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-a-persistent-container-volume) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/choosing-a-persistent-container-volume/SKILL.md) · [↑ Contents](#contents)

## Inspecting files hidden by a bind mount

<!-- entry: inspecting-files-hidden-by-a-bind-mount -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node inspecting-files-hidden-by-a-bind-mount.mjs
```

**File** · `inspecting-files-hidden-by-a-bind-mount.mjs`

```js
// Inspecting files hidden by a bind mount
const preview = (mount, logo) => ({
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

const result = preview(
  true, // Host mount enabled
  false, // Host has logo
)
console.log(result)
```

**Apply** · Toggle the mount and add a single host file to see what the application can read. Inspect the mount source and destination. Compare the image’s original directory with the host contents in a disposable environment before changing the build.

[Lesson](../guides/lab-deployment.md#inspecting-files-hidden-by-a-bind-mount) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/inspecting-files-hidden-by-a-bind-mount) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/inspecting-files-hidden-by-a-bind-mount/SKILL.md) · [↑ Contents](#contents)

## Reading container memory limits

<!-- entry: reading-container-memory-limits -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node reading-container-memory-limits.mjs
```

**File** · `reading-container-memory-limits.mjs`

```js
// Reading container memory limits
const preview = (b) => {
  const used = 120 + b
  return {
    title: used > 256 ? used - 256 + ' MiB beyond allowance' : 256 - used + ' MiB remaining',
    bars: { Demand: used, Limit: 256 },
    unit: ' MiB',
    metrics: { Baseline: '120 MiB', Buffer: b + ' MiB' },
    note: 'This additive estimate highlights a possible peak. Actual memory accounting, reclamation and enforcement depend on the host configuration.',
  }
}

const result = preview(
  96, // Buffer size · 32–320MiB
)
console.log(result)
```

**Apply** · Increase the buffer size and compare the combined demand with a 256 MiB allowance. Measure the actual working set under a representative load and inspect memory events. Account for runtime overhead, swap policy and operating-system limits.

[Lesson](../guides/lab-deployment.md#reading-container-memory-limits) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reading-container-memory-limits) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reading-container-memory-limits/SKILL.md) · [↑ Contents](#contents)

## Choosing a restart policy for a job

<!-- entry: choosing-a-restart-policy-for-a-job -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node choosing-a-restart-policy-for-a-job.mjs
```

**File** · `choosing-a-restart-policy-for-a-job.mjs`

```js
// Choosing a restart policy for a job
const preview = (p, e) => {
  const restart = p === 'Always' || (p === 'On failure' && e === 'Failure')
  return {
    title: restart ? 'Restart attempted' : 'Container stays stopped',
    trail: ['Running', 'Exit ' + (e === 'Failure' ? 1 : 0), restart ? 'Start again' : 'Stopped'],
    check: [['Successful run will stay finished', p !== 'Always']],
    note: 'This assumes the policy is active, the daemon stays running, the stop was not manual and any retry budget remains available.',
  }
}

const result = preview(
  "No restart", // Policy · No restart / On failure / Always
  "Success", // Exit · Success / Failure
)
console.log(result)
```

**Apply** · Choose the policy and exit condition. Inspect whether the runtime would attempt another start. Review the process exit contract and configure the runtime restart policy accordingly. Test normal completion, failures and manual stops separately.

[Lesson](../guides/lab-deployment.md#choosing-a-restart-policy-for-a-job) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-a-restart-policy-for-a-job) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/choosing-a-restart-policy-for-a-job/SKILL.md) · [↑ Contents](#contents)

## Combining image entrypoints and default arguments

<!-- entry: combining-image-entrypoints-and-default-arguments -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node combining-image-entrypoints-and-default-arguments.mjs
```

**File** · `combining-image-entrypoints-and-default-arguments.mjs`

```js
// Combining image entrypoints and default arguments
const preview = (s) => {
  const args = s === 'None' ? ['--format', 'pdf'] : s === 'SVG' ? ['--format', 'svg'] : ['--help']
  return {
    title: 'renderer ' + args.join(' '),
    code: 'ENTRYPOINT ["renderer"]\nCMD ["--format", "pdf"]',
    tokens: ['renderer', ...args],
    note: 'This model uses exec form and no entrypoint override. Shell-form instructions and wrapper scripts need separate inspection.',
  }
}

const result = preview(
  "None", // Run arguments · None / SVG / Help
)
console.log(result)
```

**Apply** · Supply a different output format or a help option and inspect the final arguments. Inspect the final image’s ENTRYPOINT and CMD arrays. Confirm the effective argument list in a disposable run before relying on a wrapper or override.

[Lesson](../guides/lab-deployment.md#combining-image-entrypoints-and-default-arguments) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/combining-image-entrypoints-and-default-arguments) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/combining-image-entrypoints-and-default-arguments/SKILL.md) · [↑ Contents](#contents)

## Finding a container’s missing output

<!-- entry: finding-a-containers-missing-output -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node finding-a-containers-missing-output.mjs
```

**File** · `finding-a-containers-missing-output.mjs`

```js
// Finding a container’s missing output
const preview = (where) => {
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

const result = preview(
  "File only", // Destination · File only / Standard streams / Split streams
)
console.log(result)
```

**Apply** · Select where the program writes and see which messages a standard stream collector receives. Inspect the application logging destination and runtime driver. Emit suitable non-sensitive events on the standard streams or configure a deliberate file collector.

[Lesson](../guides/lab-deployment.md#finding-a-containers-missing-output) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/finding-a-containers-missing-output) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/finding-a-containers-missing-output/SKILL.md) · [↑ Contents](#contents)

## Comparing shutdown time with a container grace period

<!-- entry: comparing-shutdown-time-with-a-container-grace-period -->

**Setup** · Save the sample in a scratch folder with Node.js 22 or later. Run the command there. The exercise uses fictional inputs and no external services.

```sh
node comparing-shutdown-time-with-a-container-grace-period.mjs
```

**File** · `comparing-shutdown-time-with-a-container-grace-period.mjs`

```js
// Comparing shutdown time with a container grace period
const preview = (g, reach) => ({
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

const result = preview(
  4, // Grace period · 2–12s
  true, // Signal reaches app
)
console.log(result)
```

**Apply** · Vary the stop timeout and the signal path. Inspect when cleanup can complete. Trace the signal path to the application, measure cleanup in a disposable environment and set a grace period using observed timings with margin.

[Lesson](../guides/lab-deployment.md#comparing-shutdown-time-with-a-container-grace-period) · [Try this example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/comparing-shutdown-time-with-a-container-grace-period) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/comparing-shutdown-time-with-a-container-grace-period/SKILL.md) · [↑ Contents](#contents)
