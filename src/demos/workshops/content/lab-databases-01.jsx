// Relational integrity · One independent export per handbook lesson.
export const example1 = (mode, join) => {
  const name = mode === 'New name' ? 'Luna' : 'Lea',
    ok = join === 'ID' || name === 'Lea'
  return {
    title: ok ? 'Concert linked to ' + name : 'Booking no longer matches',
    table: [
      ['Record', 'ID', 'Name'],
      ['Performer', 71, name],
      ['Original booking', 71, 'Lea'],
    ],
    code: 'CREATE TABLE artist (id integer PRIMARY KEY, stage_name text NOT NULL)',
    note: 'The booking stores 71 in the stable design. A name-only match depends on the label never changing.',
  }
}

export const example2 = (id, course) => {
  const duplicate = id === 3 && course !== 'C'
  return {
    title: duplicate ? 'Pair already enrolled' : 'New enrolment allowed',
    code: 'PRIMARY KEY (learner_id, course_id)',
    table: [
      ['Learner', 'Course', 'State'],
      [3, 'A', 'Saved'],
      [3, 'B', 'Saved'],
      [id, course, duplicate ? 'Duplicate' : 'New'],
    ],
    note: 'The constraint applies to the combination. Each individual column can repeat in other rows.',
  }
}

export const example3 = (room, open) => {
  const rooms = open ? [1, 2, 3] : [1, 3]
  return {
    title: rooms.includes(room) ? 'Room reference valid' : 'Missing room · reject',
    tokens: rooms.map((n) => 'Room ' + n),
    code: 'room_id integer NOT NULL REFERENCES room(id)',
    note:
      'The painting requests room ' +
      room +
      '. The database checks the referenced key at the configured constraint boundary.',
  }
}

export const example4 = (policy, n) => {
  const blocked = policy === 'RESTRICT' && n > 0
  return {
    title: blocked ? 'Removal blocked' : 'Simulated folder removed',
    code: 'folder_id integer REFERENCES folder(id) ON DELETE ' + policy,
    metrics: {
      Folders: Number(blocked),
      Notes: policy === 'CASCADE' ? 0 : n,
      'Linked notes': blocked ? n : 0,
    },
    note: 'This is a preview with nullable folder references. Choose the policy according to who owns the child records.',
  }
}

export const example5 = (a, b) => ({
  title: b > a ? 'Valid booking · ' + (b - a) + ' h' : 'Invalid same-day interval',
  code: 'CHECK (finish_hour > start_hour)',
  metrics: { Start: a + ':00', Finish: b + ':00' },
  note: 'Both columns are required in this schema. A separate constraint is needed to prevent overlap with other reservations.',
})

export const example6 = (policy, locker) => {
  const fail = locker === 'Locker 12' || (locker === 'Missing' && policy === 'Not distinct')
  return {
    title: fail ? 'Unique constraint conflict' : 'Insert permitted',
    code: policy === 'Distinct' ? 'UNIQUE (locker_no)' : 'UNIQUE NULLS NOT DISTINCT (locker_no)',
    tokens: ['Saved · NULL', 'Saved · 12', 'New · ' + locker],
    note: 'This PostgreSQL example keeps the column optional. A NOT NULL requirement would forbid missing values altogether.',
  }
}

export const example7 = (mode, parent) => {
  const defer = mode === 'Deferred'
  return {
    title: defer && parent ? 'Transaction can commit' : 'Relationship check fails',
    trail: [
      'Insert page',
      ...(!defer
        ? ['Immediate failure']
        : [parent ? 'Insert volume' : 'Volume absent', parent ? 'Commit' : 'Reject at commit']),
    ],
    code: 'REFERENCES volume(id) ' + (defer ? 'DEFERRABLE INITIALLY DEFERRED' : 'NOT DEFERRABLE'),
    note: 'Only the timing changes. Every committed page must reference a real volume.',
  }
}

export const example8 = (start, same) => {
  const clash = same && start < 12 && start + 2 > 10
  return {
    title: clash ? 'Room conflict' : 'Time available',
    table: [
      ['Room', 'From', 'Until'],
      ['A', 10, 12],
      [same ? 'A' : 'B', start, start + 2],
    ],
    code: 'EXCLUDE USING gist (room_id WITH =, slot WITH &&)',
    note: 'Both ranges include their start and exclude their end, so one booking can begin exactly as the previous booking finishes.',
  }
}
