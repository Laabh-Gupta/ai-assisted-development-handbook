// Deterministic local examples. The standalone samples use the same inputs and functions.
export const deployment = {
  'test-driven-development': {
    title: 'Test-driven development',
    group: 'Testing strategy',
    fields: [
      { label: 'Basket', kind: 'range', min: 48, max: 52, initial: 50, step: 1, suffix: '' },
      {
        label: 'Implementation',
        kind: 'choice',
        choices: ['Original', 'Fixed', 'Always free'],
        initial: 'Original',
      },
    ],
    run: (cart, version) => {
      const test = (n) => (version === 'Original' ? n > 50 : version === 'Fixed' ? n >= 50 : true)
      const failures = [49, 50, 51].filter((n) => test(n) !== n >= 50)
      return {
        Expected: cart >= 50 ? 'Free' : 'Paid',
        Actual: test(cart) ? 'Free' : 'Paid',
        'Selected test': test(cart) === cart >= 50 ? 'Pass' : 'Fail',
        'Suite failures': failures.join(', ') || 'None',
      }
    },
  },
  'systematic-debugging': {
    title: 'Systematic debugging',
    group: 'Testing strategy',
    fields: [
      { label: 'Price', kind: 'range', min: 1, max: 30, initial: 5, step: 1, suffix: 'USD' },
      {
        label: 'Fault',
        kind: 'choice',
        choices: ['API conversion', 'Display conversion', 'None'],
        initial: 'API conversion',
      },
    ],
    run: (dollars, fault) => {
      const cents = dollars * 100
      const sent = fault === 'API conversion' ? cents / 100 : cents
      const shown = sent / (fault === 'Display conversion' ? 10000 : 100)
      return {
        'Stored cents': cents,
        'API cents': sent,
        Displayed: '$' + shown.toFixed(2),
        'First mismatch': sent !== cents ? 'API' : shown !== dollars ? 'Display' : 'None',
      }
    },
  },
  'verification-before-completion': {
    title: 'Verification before completion',
    group: 'Testing strategy',
    fields: [
      {
        label: 'Run result',
        kind: 'choice',
        choices: ['Passed', 'Failed', 'Skipped'],
        initial: 'Passed',
      },
      { label: 'Revision', kind: 'choice', choices: ['Older', 'Latest'], initial: 'Older' },
      {
        label: 'Evidence',
        kind: 'choice',
        choices: ['Browser test', 'Build only'],
        initial: 'Browser test',
      },
    ],
    run: (result, version, kind) => {
      const confirmed = result === 'Passed' && version === 'Latest' && kind === 'Browser test'
      return {
        Run: kind + ' · ' + result,
        Revision: version,
        'Claim supported': confirmed ? 'Yes' : 'No',
        Next: confirmed
          ? 'Report the result'
          : result === 'Failed'
            ? 'Inspect the failure'
            : 'Run the current submission test',
      }
    },
  },
  'finding-gaps-in-test-coverage': {
    title: 'Finding gaps in test coverage',
    group: 'Testing strategy',
    fields: [
      {
        label: 'Completed order',
        kind: 'choice',
        choices: ['Asserted', 'Page opens only', 'Missing'],
        initial: 'Asserted',
      },
      { label: 'Declined card', kind: 'flag', initial: true },
      { label: 'Double click', kind: 'flag', initial: false },
    ],
    run: (order, declined, double) => {
      const gaps = [
        order !== 'Asserted' && 'Completed order',
        !declined && 'Declined card',
        !double && 'Double click',
      ].filter(Boolean)
      return {
        'Cases checked': 3 - gaps.length + ' / 3',
        'Missing assertions': gaps.join(' · ') || 'None',
        'Weak test':
          order === 'Page opens only' ? 'Page load cannot prove purchase' : 'No load-only test',
      }
    },
  },
  'website-quality-audit': {
    title: 'Website quality audit',
    group: 'Testing strategy',
    fields: [
      {
        label: 'Keyboard checkout',
        kind: 'choice',
        choices: ['Blocked', 'Works'],
        initial: 'Blocked',
      },
      { label: 'Image load', kind: 'range', min: 1, max: 6, initial: 4, step: 1, suffix: 's' },
      { label: 'Page has title', kind: 'flag', initial: false },
    ],
    run: (checkout, time, title) => {
      const issues = [
        checkout === 'Blocked' && 'Unblock keyboard checkout',
        time > 2.5 && 'Investigate main image',
        !title && 'Add a useful page title',
      ].filter(Boolean)
      return {
        Findings: issues.length,
        'First fix': issues[0] || 'Run remaining checks',
        'Observed load': time + ' s',
        'Further review': issues.slice(1).join(' · ') || 'Check other pages',
      }
    },
  },
  'capturing-ui-states': {
    title: 'Capturing UI states',
    group: 'Testing strategy',
    fields: [
      { label: 'Viewport', kind: 'choice', choices: ['Phone', 'Desktop'], initial: 'Phone' },
      { label: 'Menu open', kind: 'flag', initial: true },
      {
        label: 'Capture',
        kind: 'choice',
        choices: ['Menu region', 'Whole page'],
        initial: 'Menu region',
      },
    ],
    run: (size, open, crop) => {
      const width = size === 'Phone' ? 390 : 1280
      return {
        Viewport: width + ' px',
        Frame:
          crop === 'Whole page'
            ? width + ' × 1400'
            : open
              ? Math.min(360, width - 32) + ' × 240'
              : 'Region unavailable',
        'Menu shown': open ? 'Yes' : 'No',
        Next: open ? 'Review the sample image' : 'Open the menu before capture',
      }
    },
  },
  'reliable-end-to-end-tests': {
    title: 'Reliable end-to-end tests',
    group: 'Testing strategy',
    fields: [
      {
        label: 'Confirmation delay',
        kind: 'range',
        min: 100,
        max: 4000,
        initial: 1500,
        step: 100,
        suffix: 'ms',
      },
      {
        label: 'Strategy',
        kind: 'choice',
        choices: ['Fixed pause', 'Wait for message'],
        initial: 'Fixed pause',
      },
    ],
    run: (delay, mode) => {
      const wait = mode === 'Fixed pause' ? 1000 : Math.min(delay, 3000)
      return {
        Delay: delay + ' ms',
        'Time waited': wait + ' ms',
        Assertion: delay <= wait ? 'Passed' : 'Message still missing',
        'Idle after success': Math.max(0, wait - delay) + ' ms',
      }
    },
  },
  'python-testing-with-pytest': {
    title: 'Python testing with pytest',
    group: 'Framework tests',
    fields: [
      {
        label: 'Fixture',
        kind: 'choice',
        choices: ['Shared basket', 'Fresh basket'],
        initial: 'Shared basket',
      },
      { label: 'First case', kind: 'choice', choices: ['Book', 'Lamp'], initial: 'Book' },
    ],
    run: (fixture, first) => {
      const next = first === 'Book' ? 'Lamp' : 'Book'
      const basket = fixture === 'Shared basket' ? [first, next] : [next]
      return {
        'First case': first + ' · Pass',
        'Second basket': basket.join(' + '),
        'Second case': next + (basket.length === 1 ? ' · Pass' : ' · Unexpected item'),
      }
    },
  },
  'javascript-component-tests': {
    title: 'JavaScript component tests',
    group: 'Framework tests',
    fields: [
      { label: 'Response', kind: 'choice', choices: ['Success', 'Failure'], initial: 'Success' },
      {
        label: 'Observation',
        kind: 'choice',
        choices: ['After response', 'While waiting', 'Before click'],
        initial: 'After response',
      },
    ],
    run: (response, time) => {
      const waiting = time === 'While waiting',
        done = time === 'After response'
      return {
        Button: waiting ? 'Saving…' : done && response === 'Failure' ? 'Retry' : 'Save',
        Disabled: waiting ? 'Yes' : 'No',
        Message: done
          ? response === 'Success'
            ? 'Saved'
            : 'Could not save'
          : waiting
            ? 'In progress'
            : 'Ready',
        'Final assertion': done ? 'Check result' : 'Wait for response',
      }
    },
  },
  'spring-boot-testing-choices': {
    title: 'Spring Boot testing choices',
    group: 'Framework tests',
    fields: [
      {
        label: 'Target',
        kind: 'choice',
        choices: ['Price rule', 'Controller', 'SQL query'],
        initial: 'Price rule',
      },
      { label: 'Full request path', kind: 'flag', initial: false },
    ],
    run: (area, full) => {
      const selected = {
        'Price rule': ['Plain JUnit', 'None'],
        Controller: ['Web MVC slice', 'HTTP mapping'],
        'SQL query': ['Repository integration', 'Disposable Postgres'],
      }[area]
      return {
        Target: area,
        Approach: full ? 'Full Spring context' : selected[0],
        Dependency: full ? 'Application and test database' : selected[1],
      }
    },
  },
  'testing-temporal-workflows-in-python': {
    title: 'Testing Temporal workflows in Python',
    group: 'Framework tests',
    fields: [
      {
        label: 'Hours advanced',
        kind: 'range',
        min: 0,
        max: 48,
        initial: 26,
        step: 1,
        suffix: 'h',
      },
      { label: 'Cancelled', kind: 'flag', initial: false },
      { label: 'Reminder recorded', kind: 'flag', initial: false },
    ],
    run: (hours, cancelled, sent) => ({
      Clock: 'Hour ' + hours,
      'Stored state': sent ? 'Already sent' : cancelled ? 'Cancelled' : 'Pending',
      'New sends': !cancelled && !sent && hours >= 24 ? 1 : 0,
      Next:
        cancelled && sent
          ? 'Check conflicting history'
          : cancelled || sent
            ? 'No action'
            : hours >= 24
              ? 'Send reminder'
              : 24 - hours + ' h left',
    }),
  },
  'multi-stage-docker-builds': {
    title: 'Multi-stage Docker builds',
    group: 'Pipelines and infrastructure',
    fields: [
      {
        label: 'Build',
        kind: 'choice',
        choices: ['Single stage', 'Two stages'],
        initial: 'Single stage',
      },
      { label: 'Site files', kind: 'range', min: 5, max: 100, initial: 25, step: 5, suffix: 'MB' },
    ],
    run: (build, files) => {
      const kept = build === 'Single stage' ? 320 : 0
      return {
        'Build tools': kept + ' MB',
        'Runtime image': 40 + files + kept + ' MB',
        'Space saved': 320 - kept + ' MB',
      }
    },
  },
  'gitlab-ci-pipelines': {
    title: 'GitLab CI pipelines',
    group: 'Pipelines and infrastructure',
    fields: [
      { label: 'Runners', kind: 'choice', choices: ['One', 'Two'], initial: 'One' },
      { label: 'Checks', kind: 'choice', choices: ['Passed', 'One failed'], initial: 'Passed' },
    ],
    run: (workers, result) => {
      const tests = workers === 'One' ? 9 : 6
      const ready = result === 'Passed'
      return {
        'Test stage': tests + ' min',
        Packaging: ready ? '2 min' : 'Blocked',
        Total: 4 + tests + (ready ? 2 : 0) + ' min',
      }
    },
  },
  'gitops-deployment-workflow': {
    title: 'GitOps deployment workflow',
    group: 'Pipelines and infrastructure',
    fields: [
      { label: 'Git revision', kind: 'range', min: 10, max: 12, initial: 12, step: 1, suffix: '' },
      { label: 'Sync permission', kind: 'choice', choices: ['Wait', 'Apply'], initial: 'Wait' },
    ],
    run: (desired, policy) => ({
      Desired: desired,
      Comparison:
        desired === 11 ? 'Already aligned' : desired > 11 ? 'Upgrade pending' : 'Rollback pending',
      After: policy === 'Apply' ? desired : 11,
      Followup: policy === 'Apply' ? 'Check service health' : 'Review the difference',
    }),
  },
  'reusable-helm-charts': {
    title: 'Reusable Helm charts',
    group: 'Pipelines and infrastructure',
    fields: [
      {
        label: 'Environment',
        kind: 'choice',
        choices: ['Staging', 'Production'],
        initial: 'Staging',
      },
      {
        label: 'Replica override',
        kind: 'choice',
        choices: ['Default', '2 copies', '4 copies'],
        initial: 'Default',
      },
      { label: 'Image tag', kind: 'choice', choices: ['v1', 'v2'], initial: 'v1' },
    ],
    run: (env, how, tag) => {
      const count = how === 'Default' ? (env === 'Staging' ? 1 : 3) : Number(how[0])
      return {
        Name: 'orders-' + env.toLowerCase(),
        Image: 'orders:' + tag,
        Replicas: count,
        'Value source': how === 'Default' ? 'Environment default' : 'Explicit override',
      }
    },
  },
  'reusable-terraform-modules': {
    title: 'Reusable Terraform modules',
    group: 'Pipelines and infrastructure',
    fields: [
      {
        label: 'Requested workers',
        kind: 'range',
        min: 0,
        max: 8,
        initial: 4,
        step: 1,
        suffix: '',
      },
      { label: 'Environment', kind: 'choice', choices: ['Test', 'Production'], initial: 'Test' },
    ],
    run: (count, env) => {
      const valid = count >= 1 && count <= 6
      return {
        Group: env.toLowerCase() + '-workers',
        Requested: count,
        Validation: valid ? 'Accepted' : 'Use 1–6 workers',
        Plan: !valid
          ? 'No plan'
          : count === 3
            ? 'Unchanged'
            : count > 3
              ? 'Add ' + (count - 3)
              : 'Remove ' + (3 - count),
      }
    },
  },
  'cloud-cost-review': {
    title: 'Cloud cost review',
    group: 'Pipelines and infrastructure',
    fields: [
      { label: 'Machines', kind: 'range', min: 1, max: 10, initial: 3, step: 1, suffix: '' },
      { label: 'Hours per day', kind: 'range', min: 1, max: 24, initial: 10, step: 1, suffix: '' },
    ],
    run: (count, hours) => {
      const bill = (h) => count * h * 30 * 0.2
      return {
        'Always on': '$' + bill(24).toFixed(2),
        Scheduled: '$' + bill(hours).toFixed(2),
        'Compute savings': '$' + (bill(24) - bill(hours)).toFixed(2),
        'Hours offline per day': 24 - hours,
      }
    },
  },
  'expo-eas-workflows': {
    title: 'Expo EAS Workflows',
    group: 'Mobile delivery',
    fields: [
      {
        label: 'Change',
        kind: 'choice',
        choices: ['Pull request', 'Release tag'],
        initial: 'Pull request',
      },
      { label: 'Checks passed', kind: 'flag', initial: true },
      { label: 'Release approved', kind: 'flag', initial: false },
    ],
    run: (change, checks, approved) => {
      const release = change === 'Release tag'
      return {
        Trigger: change,
        Checks: checks ? 'Passed' : 'Failed',
        Approval: approved ? 'Granted' : 'Pending',
        Outcome: !checks
          ? 'Build blocked'
          : !release
            ? 'Preview build'
            : approved
              ? 'Prepare store build'
              : 'Wait for release approval',
      }
    },
  },
  'over-the-air-expo-updates': {
    title: 'Over-the-air Expo updates',
    group: 'Mobile delivery',
    fields: [
      {
        label: 'Change',
        kind: 'choice',
        choices: ['Text fix', 'New native code'],
        initial: 'Text fix',
      },
      {
        label: 'Target runtime',
        kind: 'choice',
        choices: ['Version 3', 'Version 2'],
        initial: 'Version 3',
      },
      { label: 'Channel', kind: 'choice', choices: ['Preview', 'Production'], initial: 'Preview' },
    ],
    run: (change, runtime, channel) => {
      const match = runtime === 'Version 3' && channel === 'Preview'
      return {
        Payload: change,
        Target: runtime + ' · ' + channel,
        Decision:
          change === 'New native code'
            ? 'Build a new binary'
            : match
              ? 'Compatible for preview testing'
              : 'Different target',
      }
    },
  },
  'mobile-store-submissions-with-eas': {
    title: 'Mobile store submissions with EAS',
    group: 'Mobile delivery',
    fields: [
      { label: 'Platform', kind: 'choice', choices: ['iOS', 'Android'], initial: 'iOS' },
      { label: 'Build number', kind: 'range', min: 12, max: 20, initial: 15, step: 1, suffix: '' },
      { label: 'Signed for distribution', kind: 'flag', initial: true },
    ],
    run: (platform, build, signed) => ({
      Destination: platform === 'iOS' ? 'TestFlight' : 'Play internal testing',
      'Build number': build,
      Signing: signed ? 'Distribution' : 'Needs signing',
      Next: !signed
        ? 'Prepare a signed binary'
        : build <= 14
          ? 'Choose a newer number'
          : 'Review the test submission',
    }),
  },
  'prometheus-metric-collection': {
    title: 'Prometheus metric collection',
    group: 'Production insights',
    fields: [
      { label: 'Instances', kind: 'range', min: 1, max: 50, initial: 10, step: 1, suffix: '' },
      {
        label: 'Interval',
        kind: 'choice',
        choices: ['15 seconds', '30 seconds', '60 seconds'],
        initial: '15 seconds',
      },
    ],
    run: (count, interval) => {
      const visits = 3600 / parseInt(interval, 10)
      return {
        'Time series': count * 20,
        'Visits per target': visits + ' / hour',
        'Samples per hour': visits * count * 20,
      }
    },
  },
  'grafana-service-dashboards': {
    title: 'Grafana service dashboards',
    group: 'Production insights',
    fields: [
      {
        label: 'Service',
        kind: 'choice',
        choices: ['Checkout', 'Catalogue', 'Offline source'],
        initial: 'Checkout',
      },
      { label: 'Window', kind: 'choice', choices: ['5 minutes', '1 hour'], initial: '5 minutes' },
    ],
    run: (service, window) => {
      const short = window === '5 minutes'
      const data =
        service === 'Offline source'
          ? null
          : service === 'Checkout'
            ? short
              ? [42, 2, 920]
              : [30, 1, 430]
            : short
              ? [180, 1, 170]
              : [155, 0.5, 150]
      return {
        Window: window,
        Traffic: data ? data[0] + ' req/s' : 'No data',
        Errors: data ? data[1] + '%' : 'No data',
        'p95 latency': data ? data[2] + ' ms' : 'No data',
      }
    },
  },
  'service-reliability-targets': {
    title: 'Service reliability targets',
    group: 'Production insights',
    fields: [
      {
        label: 'Success target',
        kind: 'choice',
        choices: ['99.9%', '99.5%', '99%'],
        initial: '99.9%',
      },
      { label: 'Failures', kind: 'range', min: 0, max: 120, initial: 8, step: 1, suffix: '' },
    ],
    run: (target, fails) => {
      const budget = Math.round(10000 - parseFloat(target) * 100)
      return {
        'Allowed failures': budget,
        Success: ((10000 - fails) / 100).toFixed(2) + '%',
        'Budget left': Math.max(0, budget - fails),
        Result: fails <= budget ? 'Target met' : fails - budget + ' over budget',
      }
    },
  },
  'service-mesh-observability': {
    title: 'Service mesh observability',
    group: 'Production insights',
    fields: [
      {
        label: 'Billing time',
        kind: 'range',
        min: 20,
        max: 250,
        initial: 100,
        step: 10,
        suffix: 'ms',
      },
      { label: 'Extra attempts', kind: 'range', min: 0, max: 3, initial: 1, step: 1, suffix: '' },
    ],
    run: (time, retries) => {
      const billing = time * (1 + retries)
      return {
        'Billing calls': 1 + retries,
        'Billing total': billing + ' ms',
        'End to end': 90 + billing + ' ms',
        'Largest share':
          billing > 70 ? 'Billing' : billing === 70 ? 'Billing and inventory' : 'Inventory',
      }
    },
  },
  'incident-response-runbooks': {
    title: 'Incident response runbooks',
    group: 'Incident response',
    fields: [
      {
        label: 'Previous backlog',
        kind: 'range',
        min: 0,
        max: 200,
        initial: 50,
        step: 10,
        suffix: '',
      },
      {
        label: 'Current backlog',
        kind: 'range',
        min: 0,
        max: 200,
        initial: 120,
        step: 10,
        suffix: '',
      },
      { label: 'Confirmed customer outage', kind: 'flag', initial: false },
    ],
    run: (before, now, outage) => ({
      Trend: now > before ? 'Growing' : now < before ? 'Shrinking' : 'Steady',
      Change: now - before,
      Next: outage
        ? 'Escalate to the incident lead'
        : now > before
          ? 'Inspect worker health'
          : now === 0
            ? 'Verify delivery recovered'
            : 'Check oldest job age',
    }),
  },
  'on-call-shift-handover': {
    title: 'On-call shift handover',
    group: 'Incident response',
    fields: [
      {
        label: 'Queue',
        kind: 'choice',
        choices: ['Draining', 'Still growing', 'Recovered'],
        initial: 'Draining',
      },
      { label: 'Recheck in', kind: 'range', min: 5, max: 45, initial: 15, step: 5, suffix: 'min' },
      { label: 'Incoming owner confirms', kind: 'flag', initial: false },
    ],
    run: (queue, delay, confirmed) => ({
      Status: queue,
      Owner: confirmed ? 'Incoming engineer' : 'Outgoing engineer',
      'Next check': '14:' + String(delay).padStart(2, '0') + ' UTC',
      Action:
        queue === 'Still growing'
          ? 'Follow escalation plan'
          : queue === 'Draining'
            ? 'Check oldest job'
            : 'Confirm sustained recovery',
    }),
  },
  'blameless-postmortems': {
    title: 'Blameless postmortems',
    group: 'Incident response',
    fields: [
      {
        label: 'Detection delay',
        kind: 'range',
        min: 0,
        max: 30,
        initial: 8,
        step: 1,
        suffix: 'min',
      },
      {
        label: 'Recovery after detection',
        kind: 'range',
        min: 1,
        max: 60,
        initial: 20,
        step: 1,
        suffix: 'min',
      },
      { label: 'Action owner recorded', kind: 'flag', initial: false },
    ],
    run: (delay, recovery, owner) => {
      const at = (m) => 12 + Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0')
      return {
        Detected: at(delay),
        Recovered: at(delay + recovery),
        'Impact window': delay + recovery + ' min',
        Followup: owner ? 'Agree on due date and test' : 'Choose an action owner',
      }
    },
  },
  'static-sites-on-firebase-hosting': {
    title: 'Static sites on Firebase Hosting',
    group: 'Firebase releases and monitoring',
    fields: [
      {
        label: 'Request',
        kind: 'choice',
        choices: ['/chapters/data', '/styles.css', '/lost.png', '/unknown'],
        initial: '/chapters/data',
      },
      {
        label: 'Rewrite',
        kind: 'choice',
        choices: ['None', 'Chapters only', 'All paths'],
        initial: 'None',
      },
    ],
    run: (path, rule) => {
      const asset = path === '/styles.css',
        nested = path.startsWith('/chapters/')
      const shell = !asset && (rule === 'All paths' || (rule === 'Chapters only' && nested))
      return {
        Path: path,
        Result: asset ? '200 · CSS' : shell ? '200 · App shell' : '404 · Missing',
        Check:
          asset || shell === nested
            ? 'Expected response'
            : nested
              ? 'Add a route rewrite'
              : 'Rewrite is too broad',
      }
    },
  },
  'firebase-app-hosting-for-server-rendering': {
    title: 'Firebase App Hosting for server rendering',
    group: 'Firebase releases and monitoring',
    fields: [
      {
        label: 'Page',
        kind: 'choice',
        choices: ['Personal dashboard', 'Public guide'],
        initial: 'Personal dashboard',
      },
      { label: 'Build root', kind: 'choice', choices: ['web', 'repo'], initial: 'web' },
      { label: 'Runtime configured', kind: 'flag', initial: false },
    ],
    run: (page, root, runtime) => {
      const built = root === 'web',
        privatePage = page === 'Personal dashboard'
      return {
        Output: privatePage ? 'Server response' : 'Static file',
        Build: built ? 'Root found' : 'Check app root',
        Preview: !built
          ? 'Waiting for build'
          : privatePage && !runtime
            ? 'Missing server setting'
            : 'Ready to check',
      }
    },
  },
  'releasing-features-with-firebase-remote-config': {
    title: 'Releasing features with Firebase Remote Config',
    group: 'Firebase releases and monitoring',
    fields: [
      { label: 'Rollout', kind: 'range', min: 0, max: 100, initial: 10, step: 5, suffix: '%' },
      { label: 'Reader number', kind: 'range', min: 1, max: 100, initial: 7, step: 1, suffix: '' },
      {
        label: 'Update',
        kind: 'choice',
        choices: ['Next launch', 'Just fetched', 'Offline'],
        initial: 'Next launch',
      },
    ],
    run: (share, number, step) => {
      const picked = number <= share,
        available = step !== 'Offline'
      return {
        'In rollout': picked ? 'Yes' : 'No',
        Fetched: !available ? 'Unavailable' : picked ? 'New toolbar' : 'Old toolbar',
        Visible: available && picked && step === 'Next launch' ? 'New toolbar' : 'Old toolbar',
      }
    },
  },
  'analytics-events-in-firebase': {
    title: 'Analytics events in Firebase',
    group: 'Firebase releases and monitoring',
    fields: [
      { label: 'Taps', kind: 'range', min: 1, max: 5, initial: 2, step: 1, suffix: '' },
      {
        label: 'Request',
        kind: 'choice',
        choices: ['Success', 'Pending', 'Failed'],
        initial: 'Success',
      },
      { label: 'Collection enabled', kind: 'flag', initial: true },
    ],
    run: (taps, result, enabled) => ({
      save_tapped: enabled ? taps : 0,
      bookmark_saved: enabled && result === 'Success' ? 1 : 0,
      save_failed: enabled && result === 'Failed' ? 1 : 0,
      Collection: enabled ? 'Test events only' : 'Off',
    }),
  },
  'reading-firebase-crashlytics-reports': {
    title: 'Reading Firebase Crashlytics reports',
    group: 'Firebase releases and monitoring',
    fields: [
      {
        label: 'Affected users',
        kind: 'range',
        min: 0,
        max: 100,
        initial: 10,
        step: 1,
        suffix: '',
      },
      {
        label: 'Crashes per affected user',
        kind: 'range',
        min: 1,
        max: 10,
        initial: 1,
        step: 1,
        suffix: '',
      },
    ],
    run: (users, repeats) => ({
      Crashes: users * repeats,
      'Users affected': users,
      'Crash-free users': ((1000 - users) / 10).toFixed(1) + '%',
      Repeats: users * (repeats - 1),
    }),
  },
}
