// Writing for the screen · One independent export per handbook lesson.
export const example1 = ([state, n]) => (
  <div className="w-paper">
    <span className="w-label">Weekly letter · {state}</span>
    <b>{n} subscribers</b>
    <div className="w-grid">
      <div className="w-stack">
        <small>Unclear</small>
        <span className="w-btn">Continue</span>
      </div>
      <div className="w-stack">
        <small>Specific</small>
        <span className="w-btn w-cta">
          {
            {
              Draft: 'Preview email',
              Review: 'Send to ' + n + ' readers',
              Scheduled: 'Change send time',
            }[state]
          }
        </span>
      </div>
    </div>
    <p className="w-note">
      {state === 'Review'
        ? 'This step sends the letter.'
        : 'No message leaves the editor at this step.'}
    </p>
  </div>
)

export const example2 = (reason) => {
  const [code, result, step] = {
    'Large file': ['SIZE_LIMIT', 'The photo is 9 MB.', 'Choose a photo up to 5 MB.'],
    'Wrong format': ['BAD_TYPE', 'This file is a PDF.', 'Choose a JPG or PNG photo.'],
    Connection: [
      'OFFLINE',
      'The upload paused. Your file is still selected.',
      'Reconnect and try again.',
    ],
    Unknown: [
      'UNKNOWN',
      'We could not confirm the upload.',
      'Check the archive before trying again.',
    ],
  }[reason]
  return {
    title: 'Archive upload',
    before: 'Operation failed · ' + code,
    after: result + ' ' + step,
    note: 'The new message tells the photographer what happened and how to proceed.',
  }
}

export const example3 = ([purpose]) => (
  <div className="w-paper">
    <b>Drop-off preferences</b>
    <span className="w-chip">{purpose}</span>
    {purpose === 'No contact' ? (
      <p>We will leave the parcel at reception. No number needed.</p>
    ) : (
      <div className="w-inset">
        <b>Phone number · example</b>
        <div className="w-card" style={{ marginBlock: 8 }}>
          000 000 0000
        </div>
        {purpose === 'Driver call'
          ? 'The driver will call if the entrance is closed.'
          : 'We will send a text when your parcel reaches reception.'}
      </div>
    )}
  </div>
)

export const example4 = (mode, limit) => {
  const names = ['Q1', 'Q2', 'Q3', 'Q4'].map((q) =>
      mode === 'Quarter first' ? q + ' · Studio progress report' : 'Studio progress report · ' + q,
    ),
    clip = names.map((s) => (s.length <= limit ? s : s.slice(0, limit - 1) + '…'))
  return {
    title: new Set(clip).size + ' distinct labels out of 4',
    table: [['File', 'Visible in picker'], ...clip.map((x, i) => [i + 1, x])],
    note: 'The full report title remains available. Putting the quarter first helps even when very little text fits.',
  }
}

export const example5 = (where, state) => {
  const ready = state === 'Ready'
  return {
    title: 'Rehearsal mix · ' + where,
    trail: ['Queued', 'Rendering', 'Ready'].map((s) => (s === state ? '● ' + s : s)),
    quote: ready
      ? 'Your mix is ready. Open Recordings to listen.'
      : (state === 'Queued' ? 'Your mix is waiting. ' : 'Preparing your mix. ') +
        (where === 'Local'
          ? 'Keep this page open until it finishes.'
          : 'You can leave. Find the result in Recordings.'),
    note: ready
      ? 'The destination replaces the waiting instruction.'
      : 'The message explains what will happen if you leave.',
  }
}

export const example6 = ([optOut], set) => (
  <div className="w-paper">
    <span className="w-label">Stored preference · opt out {String(optOut)}</span>
    <label className="w-row">
      <input type="checkbox" checked={optOut} onChange={(e) => set(0, e.target.checked)} />
      Do not send weekend issues
    </label>
    <div className="w-rule" />
    <label className="w-row">
      <input type="checkbox" checked={!optOut} onChange={(e) => set(0, !e.target.checked)} />
      Send me the weekend issue
    </label>
    <output className="w-inset">{optOut ? 'No weekend email' : 'Weekend email on'}</output>
  </div>
)

export const example7 = (term) => {
  const [full, use] = {
    DPI: ['dots per inch', 'This describes how densely a printer can place dots.'],
    CMYK: ['cyan, magenta, yellow and black', 'These four ink colours combine on paper.'],
    SVG: ['scalable vector graphics', 'The shapes can be resized without a fixed pixel grid.'],
  }[term]
  return {
    title: 'A note for the printer',
    quote: full + ' (' + term + '). ' + use,
    metrics: { 'Later reference': term },
    note: 'Explain the term in its first appearance, then use the short form consistently.',
  }
}

export const example8 = (city) => {
  const zones = {
      London: 'Europe/London',
      Delhi: 'Asia/Kolkata',
      Tokyo: 'Asia/Tokyo',
      Honolulu: 'Pacific/Honolulu',
    },
    when = new Date('2027-06-10T20:00:00Z'),
    local = new Intl.DateTimeFormat('en-GB', {
      dateStyle: 'long',
      timeStyle: 'short',
      timeZone: zones[city],
    }).format(when)
  return {
    title: 'Film club vote · ' + city,
    before: 'Voting closes tomorrow evening.',
    after: 'Vote by ' + local + ' (' + city + ' time).',
    note: 'Every city uses the same deadline of 10 June 2027 at 20:00 UTC.',
  }
}
