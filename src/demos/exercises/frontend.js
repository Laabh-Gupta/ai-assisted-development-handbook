// Deterministic local examples. The standalone samples use the same inputs and functions.
export const frontend = {
  'responsive-container-layouts': {
    title: 'Responsive container layouts',
    group: 'React and layout',
    fields: [
      {
        label: 'Panel width',
        kind: 'range',
        min: 200,
        max: 680,
        initial: 410,
        step: 10,
        suffix: 'px',
      },
      {
        label: 'Breakpoint',
        kind: 'range',
        min: 280,
        max: 540,
        initial: 380,
        step: 10,
        suffix: 'px',
      },
    ],
    run: (width, stop) => ({
      Layout: width >= stop ? 'Side by side' : 'Stacked',
      Width: width + 'px',
      Rule: '@container (min-width: ' + stop + 'px)',
    }),
  },
  'reusable-component-contracts': {
    title: 'Reusable component contracts',
    group: 'React and layout',
    fields: [
      { label: 'Quantity', kind: 'range', min: 0, max: 5, initial: 2, step: 1, suffix: '' },
      { label: 'Action', kind: 'choice', choices: ['Add', 'Remove'], initial: 'Add' },
      { label: 'Disabled', kind: 'flag', initial: false },
    ],
    run: (n, action, disabled) => {
      const next = disabled ? n : Math.max(0, Math.min(5, n + (action === 'Add' ? 1 : -1)))
      return {
        Value: next,
        Event: n === next ? 'No change' : 'quantityChanged(' + next + ')',
        Limit: '0 to 5',
      }
    },
  },
  'react-composition-patterns': {
    title: 'React composition patterns',
    group: 'React and layout',
    fields: [
      { label: 'Mode', kind: 'choice', choices: ['Edit', 'Preview'], initial: 'Edit' },
      { label: 'Include help', kind: 'flag', initial: true },
    ],
    run: (mode, help) => ({
      Children: [
        'Title',
        mode === 'Edit' ? 'Form' : 'Summary',
        ...(help ? ['HelpLink'] : []),
        'Footer',
      ].join(' → '),
      Action: mode === 'Edit' ? 'Save changes' : 'Close',
      Owner: 'Dialog owns open state',
    }),
  },
  'react-request-waterfalls': {
    title: 'React request waterfalls',
    group: 'React and layout',
    fields: [
      { label: 'Profile', kind: 'range', min: 50, max: 1000, initial: 350, step: 50, suffix: 'ms' },
      {
        label: 'Activity',
        kind: 'range',
        min: 50,
        max: 1000,
        initial: 500,
        step: 50,
        suffix: 'ms',
      },
      { label: 'Needs profile result', kind: 'flag', initial: false },
    ],
    run: (profile, feed, dependent) => ({
      Elapsed: (dependent ? profile + feed : Math.max(profile, feed)) + ' ms',
      Sequential: profile + feed + ' ms',
      Overlap: (dependent ? 0 : Math.min(profile, feed)) + ' ms',
    }),
  },
  'react-state-ownership': {
    title: 'React state ownership',
    group: 'React and layout',
    fields: [
      {
        label: 'Value',
        kind: 'choice',
        choices: ['Draft', 'Server data', 'Shareable filter'],
        initial: 'Draft',
      },
      { label: 'Used by siblings', kind: 'flag', initial: true },
    ],
    run: (value, shared) => ({
      Home:
        value === 'Server data'
          ? 'Query cache'
          : value === 'Shareable filter'
            ? 'URL parameters'
            : shared
              ? 'Closest shared parent'
              : 'Input component',
      Readers: shared ? 'Sibling views' : 'One view',
      Update: value === 'Server data' ? 'Refresh or invalidate' : 'Change the source once',
    }),
  },
  'react-view-transitions': {
    title: 'React view transitions',
    group: 'React and layout',
    fields: [
      { label: 'Selected', kind: 'choice', choices: ['Harbour', 'Forest'], initial: 'Harbour' },
      { label: 'Destination', kind: 'choice', choices: ['Harbour', 'Forest'], initial: 'Harbour' },
      { label: 'Reduce motion', kind: 'flag', initial: false },
    ],
    run: (from, to, reduce) => ({
      Transition: reduce ? 'Instant' : from === to ? 'Shared image' : 'Crossfade',
      Source: 'photo-' + from.toLowerCase(),
      Target: 'photo-' + to.toLowerCase(),
    }),
  },
  'nextjs-app-router-boundaries': {
    title: 'Next.js App Router boundaries',
    group: 'React and layout',
    fields: [
      {
        label: 'Reviews',
        kind: 'choice',
        choices: ['Ready', 'Slow', 'Unavailable'],
        initial: 'Slow',
      },
      { label: 'Separate boundary', kind: 'flag', initial: true },
    ],
    run: (reviews, split) => ({
      First: reviews === 'Ready' || split ? 'Product details' : 'Page fallback',
      Reviews: reviews === 'Ready' ? 'Shown' : reviews === 'Slow' ? 'Loading…' : 'Retry reviews',
      Client: 'Quantity picker',
    }),
  },
  'vue-component-design': {
    title: 'Vue component design',
    group: 'Vue applications',
    fields: [
      { label: 'Guest', kind: 'choice', choices: ['Sal', 'Noor', 'Mae'], initial: 'Sal' },
      { label: 'Attending', kind: 'flag', initial: true },
    ],
    run: (guest, answer) => {
      const replies = { Sal: true, Noor: false, Mae: true, [guest]: answer }
      return {
        Event: 'reply(' + guest + ', ' + answer + ')',
        Total: Object.values(replies).filter(Boolean).length + ' of 3',
      }
    },
  },
  'vue-composables': {
    title: 'Vue composables',
    group: 'Vue applications',
    fields: [
      { label: 'Price limit', kind: 'range', min: 10, max: 90, initial: 50, step: 10, suffix: '' },
      {
        label: 'Source',
        kind: 'choice',
        choices: ['Reactive', 'Fixed at 40'],
        initial: 'Reactive',
      },
    ],
    run: (price, source) => {
      const cap = source === 'Reactive' ? price : 40
      return {
        Limit: cap,
        Matches: [10, 25, 45, 70, 85].filter((v) => v <= cap).join(', '),
        Slider: price,
      }
    },
  },
  'pinia-stores': {
    title: 'Pinia stores',
    group: 'Vue applications',
    fields: [
      { label: 'Notebooks', kind: 'range', min: 0, max: 6, initial: 2, step: 1, suffix: '' },
      { label: 'Pens', kind: 'range', min: 0, max: 6, initial: 3, step: 1, suffix: '' },
    ],
    run: (books, pens) => ({
      Badge: books + pens,
      Subtotal: (books * 450 + pens * 125) / 100 + ' credits',
      Checkout: books + pens ? 'Enabled' : 'Basket empty',
    }),
  },
  'vue-router-navigation': {
    title: 'Vue Router navigation',
    group: 'Vue applications',
    fields: [
      { label: 'Book', kind: 'choice', choices: ['12', '15', '21', '24'], initial: '15' },
      { label: 'Unsaved edit', kind: 'flag', initial: false },
    ],
    run: (book, dirty) => ({
      Requested: '/books/' + book,
      Action:
        Number(book) === 12 ? 'Stay here' : dirty ? 'Confirm navigation' : 'Load the selected book',
      Visible: dirty ? 'Book 12' : 'Book ' + book,
    }),
  },
  'debug-vue-updates': {
    title: 'Debug Vue updates',
    group: 'Vue applications',
    fields: [
      {
        label: 'First response',
        kind: 'range',
        min: 20,
        max: 500,
        initial: 320,
        step: 20,
        suffix: 'ms',
      },
      { label: 'Ignore stale replies', kind: 'flag', initial: false },
    ],
    run: (first, guard) => ({
      Shown: first > 200 && !guard ? 'red' : 'red shoes',
      Last: first > 200 ? 'Older query' : 'Newer query',
      Check: first > 200 && !guard ? 'Late response replaced the page' : 'Latest results kept',
    }),
  },
  'vue-component-tests': {
    title: 'Vue component tests',
    group: 'Vue applications',
    fields: [
      { label: 'Seats', kind: 'choice', choices: ['Available', 'Sold out'], initial: 'Available' },
      { label: 'Await update', kind: 'flag', initial: true },
    ],
    run: (seats, settled) => ({
      Screen: !settled ? 'Choose seats' : seats === 'Available' ? 'Saved' : 'Section full',
      Expected: seats === 'Available' ? 'Saved' : 'Section full',
      Test: settled ? 'Read final state' : 'Wait for the update',
    }),
  },
  'native-expo-screens': {
    title: 'Native Expo screens',
    group: 'Mobile interfaces',
    fields: [
      { label: 'Bottom inset', kind: 'range', min: 0, max: 50, initial: 34, step: 2, suffix: 'pt' },
      {
        label: 'Content margin',
        kind: 'range',
        min: 8,
        max: 32,
        initial: 16,
        step: 4,
        suffix: 'pt',
      },
    ],
    run: (inset, gap) => ({
      'Bottom space': inset + gap + ' pt',
      'System inset': inset + ' pt',
      'Content margin': gap + ' pt',
    }),
  },
  'expo-design-systems': {
    title: 'Expo design systems',
    group: 'Mobile interfaces',
    fields: [
      { label: 'Appearance', kind: 'choice', choices: ['Light', 'Dark'], initial: 'Light' },
      { label: 'Membership', kind: 'choice', choices: ['Active', 'Expired'], initial: 'Active' },
    ],
    run: (mode, status) => {
      const dark = mode === 'Dark'
      return {
        Surface: dark ? '#17212d' : '#ffffff',
        Text: dark ? '#f7fafc' : '#102030',
        Badge: status === 'Active' ? (dark ? '#8ce8be' : '#146041') : dark ? '#ffbf94' : '#933c12',
        Label: status,
      }
    },
  },
  'expo-router-links': {
    title: 'Expo Router links',
    group: 'Mobile interfaces',
    fields: [
      { label: 'Event', kind: 'choice', choices: ['Talk', 'Concert', 'Workshop'], initial: 'Talk' },
      { label: 'Record available', kind: 'flag', initial: true },
    ],
    run: (event, exists) => {
      const id = { Talk: 42, Concert: 63, Workshop: 85 }[event]
      return {
        Path: '/events/' + id,
        Route: 'events/[id].tsx',
        Screen: exists ? event + ' details' : 'Event unavailable',
        Exit: 'All events',
      }
    },
  },
  'expo-gesture-animation': {
    title: 'Expo gesture animation',
    group: 'Mobile interfaces',
    fields: [
      { label: 'Open amount', kind: 'range', min: 0, max: 100, initial: 45, step: 5, suffix: '%' },
      { label: 'Flick', kind: 'choice', choices: ['None', 'Up', 'Down'], initial: 'None' },
      { label: 'Reduce motion', kind: 'flag', initial: false },
    ],
    run: (open, flick, reduce) => {
      const target = flick === 'Up' ? 100 : flick === 'Down' ? 0 : Math.round(open / 50) * 50
      return {
        Destination: target + '%',
        Travel: Math.abs(target - open) + '%',
        Transition: reduce ? 'Instant' : 'Spring to target',
      }
    },
  },
  'react-native-list-performance': {
    title: 'React Native list performance',
    group: 'Mobile interfaces',
    fields: [
      { label: 'Row height', kind: 'range', min: 40, max: 160, initial: 80, step: 10, suffix: '' },
      {
        label: 'Extra rows per side',
        kind: 'range',
        min: 0,
        max: 24,
        initial: 4,
        step: 1,
        suffix: '',
      },
    ],
    run: (height, extra) => {
      const visible = Math.ceil(720 / height)
      return {
        'Visible rows': visible,
        'Rendered rows': visible + extra * 2,
        'Skipped rows': 500 - visible - extra * 2,
      }
    },
  },
  'swiftui-state-and-bindings': {
    title: 'SwiftUI state and bindings',
    group: 'Mobile interfaces',
    fields: [
      { label: 'Editing', kind: 'choice', choices: ['Binding', 'Draft'], initial: 'Draft' },
      { label: 'Alerts on', kind: 'flag', initial: true },
      { label: 'Save draft', kind: 'flag', initial: false },
    ],
    run: (mode, on, save) => ({
      Editor: on ? 'On' : 'Off',
      Parent: (mode === 'Binding' || save) && on ? 'On' : 'Off',
      Commit: mode === 'Binding' ? 'Immediate' : save ? 'Saved' : 'Pending',
    }),
  },
  'swiftdata-persistence': {
    title: 'SwiftData persistence',
    group: 'Mobile interfaces',
    fields: [
      { label: 'New drafts', kind: 'range', min: 0, max: 8, initial: 2, step: 1, suffix: '' },
      {
        label: 'Operation',
        kind: 'choice',
        choices: ['Save', 'Rollback', 'Save failed'],
        initial: 'Save',
      },
    ],
    run: (count, operation) => ({
      'Before operation': 3 + count,
      'On disk': operation === 'Save' ? 3 + count : 3,
      Pending: operation === 'Save failed' ? count : 0,
    }),
  },
  'swift-task-cancellation': {
    title: 'Swift task cancellation',
    group: 'Mobile interfaces',
    fields: [
      { label: 'Last reply', kind: 'choice', choices: ['Mountain', 'Coast'], initial: 'Mountain' },
      { label: 'Check cancellation', kind: 'flag', initial: true },
    ],
    run: (last, guard) => ({
      Visible: guard ? 'Coast' : last,
      Discarded: guard ? 'Mountain' : 'None',
      Current: 'Coast',
      Result: last === 'Mountain' && !guard ? 'Stale content' : 'Correct forecast',
    }),
  },
  'expo-project-structure': {
    title: 'Expo project structure',
    group: 'Expo projects',
    fields: [
      {
        label: 'File',
        kind: 'choice',
        choices: ['Screen', 'Component', 'Helper'],
        initial: 'Screen',
      },
      { label: 'Use src folder', kind: 'flag', initial: true },
    ],
    run: (role, src) => ({
      Path:
        (src ? 'src/' : '') +
        {
          Screen: 'app/products/[id].tsx',
          Component: 'components/Price.tsx',
          Helper: 'lib/formatPrice.ts',
        }[role],
      Routable: role === 'Screen' ? 'Yes' : 'No',
    }),
  },
  'expo-data-fetching': {
    title: 'Expo data fetching',
    group: 'Expo projects',
    fields: [
      { label: 'Connection', kind: 'choice', choices: ['Offline', 'Online'], initial: 'Offline' },
      {
        label: 'Saved list',
        kind: 'choice',
        choices: ['Same account', 'Different account', 'None'],
        initial: 'Same account',
      },
    ],
    run: (network, cache) => {
      const online = network === 'Online',
        saved = cache === 'Same account'
      return {
        Display: online ? 'Fresh timetable' : saved ? 'Saved timetable' : 'No timetable available',
        Action: online ? 'Refresh on return' : saved ? 'Show last updated time' : 'Offer retry',
        Cache: cache,
      }
    },
  },
  'expo-dom-components': {
    title: 'Expo DOM components',
    group: 'Expo projects',
    fields: [
      { label: 'Target', kind: 'choice', choices: ['iOS', 'Android', 'Web'], initial: 'iOS' },
      { label: 'Widget loaded', kind: 'flag', initial: true },
    ],
    run: (target, loaded) => ({
      Host: target === 'Web' ? 'Browser' : target + ' web view',
      Display: loaded ? 'Interactive chart' : 'Accessible table',
      Shared: 'Monthly totals as plain data',
    }),
  },
  'migrate-a-web-app-to-expo': {
    title: 'Migrate a web app to Expo',
    group: 'Expo projects',
    fields: [
      {
        label: 'Dependency',
        kind: 'choice',
        choices: ['Price rules', 'DOM chart', 'Browser storage'],
        initial: 'Price rules',
      },
      { label: 'Target', kind: 'choice', choices: ['iOS', 'Android', 'Web'], initial: 'iOS' },
    ],
    run: (part, target) => ({
      Plan:
        target === 'Web' || part === 'Price rules'
          ? 'Reuse shared code'
          : part === 'DOM chart'
            ? 'Isolate a web widget'
            : 'Choose device storage',
      Check:
        part === 'Price rules'
          ? 'Same basket total'
          : part === 'DOM chart'
            ? 'Readable chart and table'
            : 'Reopen saved basket',
      Target: target,
    }),
  },
  'expo-development-builds': {
    title: 'Expo development builds',
    group: 'Expo projects',
    fields: [
      {
        label: 'Change',
        kind: 'choice',
        choices: ['New native module', 'Text update', 'Native config'],
        initial: 'New native module',
      },
      { label: 'Matching client', kind: 'flag', initial: false },
    ],
    run: (change, current) => ({
      Next:
        change === 'Text update' || current
          ? 'Reload JavaScript'
          : 'Build and install a matching client',
      Scope: change === 'Text update' ? 'Bundle only' : 'Native project',
      Device: current ? 'Matching' : 'Earlier build',
    }),
  },
  'ios-app-clips-with-expo': {
    title: 'iOS App Clips with Expo',
    group: 'Expo projects',
    fields: [
      { label: 'Full app installed', kind: 'flag', initial: false },
      { label: 'Link', kind: 'choice', choices: ['Station 7', 'No station'], initial: 'Station 7' },
    ],
    run: (full, link) => ({
      Destination: full ? 'Full app' : 'App Clip',
      Screen: link === 'Station 7' ? 'Hire at station 7' : 'Choose a station',
      Link: link === 'Station 7' ? '/hire/7' : '/hire',
    }),
  },
  'expo-sdk-upgrades': {
    title: 'Expo SDK upgrades',
    group: 'Expo projects',
    fields: [
      {
        label: 'Package mismatches',
        kind: 'range',
        min: 0,
        max: 6,
        initial: 2,
        step: 1,
        suffix: '',
      },
      { label: 'Client rebuilt', kind: 'flag', initial: false },
      { label: 'Device test', kind: 'flag', initial: false },
    ],
    run: (issues, rebuilt, passed) => ({
      Next: issues
        ? 'Align dependency versions'
        : !rebuilt
          ? 'Rebuild development client'
          : !passed
            ? 'Retest camera on device'
            : 'Record the working upgrade',
      Remaining: issues + Number(!rebuilt) + Number(!passed),
      Packages: issues,
    }),
  },
  'core-web-vitals': {
    title: 'Core Web Vitals',
    group: 'Loading and discovery',
    fields: [
      { label: 'LCP', kind: 'range', min: 500, max: 5000, initial: 2200, step: 100, suffix: 'ms' },
      { label: 'INP', kind: 'range', min: 50, max: 600, initial: 340, step: 10, suffix: 'ms' },
      {
        label: 'CLS in hundredths',
        kind: 'range',
        min: 0,
        max: 40,
        initial: 6,
        step: 1,
        suffix: '',
      },
    ],
    run: (lcp, inp, cls) => {
      const slow = [
        lcp > 2500 ? 'Loading' : '',
        inp > 200 ? 'Interaction' : '',
        cls > 10 ? 'Layout' : '',
      ].filter(Boolean)
      return {
        Inspect: slow.join(', ') || 'All in the good range',
        Sample: lcp + ' ms · ' + inp + ' ms · ' + (cls / 100).toFixed(2),
      }
    },
  },
  'page-performance-budgets': {
    title: 'Page performance budgets',
    group: 'Loading and discovery',
    fields: [
      { label: 'Scripts', kind: 'range', min: 0, max: 500, initial: 160, step: 10, suffix: 'KB' },
      { label: 'Images', kind: 'range', min: 0, max: 600, initial: 280, step: 10, suffix: 'KB' },
    ],
    run: (js, images) => {
      const size = js + images + 60
      return {
        Transferred: size + ' KB',
        Budget: size > 450 ? size - 450 + ' KB over' : 450 - size + ' KB left',
        Largest: Math.max(js, images, 60) + ' KB',
      }
    },
  },
  'search-engine-visibility': {
    title: 'Search engine visibility',
    group: 'Loading and discovery',
    fields: [
      {
        label: 'Response',
        kind: 'choice',
        choices: ['Public', 'Sign in required', 'Missing'],
        initial: 'Public',
      },
      { label: 'Allow indexing', kind: 'flag', initial: true },
      { label: 'Tracking link', kind: 'flag', initial: true },
    ],
    run: (response, allow, tag) => ({
      Check:
        response !== 'Public'
          ? 'Check public access'
          : !allow
            ? 'Review noindex'
            : 'Eligible for discovery',
      Visited: '/classes/clay' + (tag ? '?utm_source=poster' : ''),
      Canonical: '/classes/clay',
    }),
  },
  'browser-compatibility-review': {
    title: 'Browser compatibility review',
    group: 'Loading and discovery',
    fields: [
      { label: 'Clipboard API', kind: 'flag', initial: true },
      { label: 'Permission', kind: 'choice', choices: ['Granted', 'Denied'], initial: 'Granted' },
    ],
    run: (available, permission) => ({
      Feedback:
        available && permission === 'Granted' ? 'Link copied' : 'Select and copy the address',
      Method: !available
        ? 'Manual'
        : permission === 'Denied'
          ? 'Manual after rejection'
          : 'Clipboard write',
    }),
  },
  'checking-a-svelte-component': {
    title: 'Checking a Svelte component',
    group: 'Svelte components',
    fields: [
      { label: 'Clicks', kind: 'range', min: 1, max: 8, initial: 3, step: 1, suffix: '' },
      { label: 'Click handler', kind: 'flag', initial: true },
      {
        label: 'Counter',
        kind: 'choice',
        choices: ['Plain variable', 'Reactive state'],
        initial: 'Plain variable',
      },
    ],
    run: (clicks, handler, kind) => {
      const count = handler ? clicks : 0
      const reactive = kind === 'Reactive state'
      return {
        'Value in handler': count,
        'Screen shows': reactive ? count : 0,
        'Guide to open': !handler
          ? 'Event attributes'
          : !reactive
            ? '$state'
            : 'Check the interaction',
      }
    },
  },
  'derived-values-in-svelte': {
    title: 'Derived values in Svelte',
    group: 'Svelte components',
    fields: [
      { label: 'Copies', kind: 'range', min: 0, max: 10, initial: 3, step: 1, suffix: '' },
      { label: 'Unit price', kind: 'range', min: 1, max: 20, initial: 8, step: 1, suffix: '' },
      {
        label: 'Display',
        kind: 'choice',
        choices: ['Derived total', 'Initial snapshot'],
        initial: 'Derived total',
      },
    ],
    run: (qty, price, view) => {
      const total = qty * price
      const shown = view === 'Derived total' ? total : 8
      return {
        Calculation: qty + ' × ' + price,
        Expected: total + ' credits',
        Displayed: shown + ' credits',
        Check: total === shown ? 'Matches basket' : 'Stale total',
      }
    },
  },
}
