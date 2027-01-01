// HTTP responses and resources · One independent export per handbook lesson.
export const example1 = (id) => {
  const path = '/repairs/' + id
  return {
    title: '201 Created · request ' + id,
    code: 'POST /repairs\n\nHTTP/1.1 201 Created\nLocation: ' + path,
    trail: ['Submit form', 'Store #' + id, 'GET ' + path],
    note: 'The service chooses the identifier. The client follows the returned address.',
  }
}

export const example2 = (method, mib) => ({
  title: method + ' /maps/east.pdf',
  code: 'Content-Type: application/pdf\nContent-Length: ' + mib * 1048576,
  bars: { 'File size': mib, 'Body transferred': method === 'GET' ? mib : 0 },
  unit: ' MiB',
  note: 'The header describes the selected file. A HEAD response carries headers alone and still incurs request overhead.',
})

export const example3 = (method, state) => {
  const allowed = state === 'Draft' ? ['GET', 'HEAD', 'PATCH', 'DELETE'] : ['GET', 'HEAD'],
    ok = allowed.includes(method)
  return {
    title: ok ? 'Continue to handler' : '405 Method Not Allowed',
    code: method + ' /posters/17' + (ok ? '' : '\nAllow: ' + allowed.join(', ')),
    tokens: allowed,
    note:
      'The sample route is ' +
      state.toLowerCase() +
      '. Supported actions still require the normal account checks.',
  }
}

export const example4 = (list) => ({
  title: list ? '200 OK' : '204 No Content',
  trail: [
    'Remove track',
    list ? 'Return updated list' : 'No response body',
    list ? 'Decode list' : 'Finish locally',
  ],
  code: list ? '["North", "Dawn"]' : 'if (response.status === 204) return',
  metrics: { 'JSON parser calls': Number(list) },
  note: 'The deletion is complete in either case. The response contract determines whether decoding is appropriate.',
})

export const example5 = (redirect, id) => ({
  title: redirect ? 'Refresh reads the receipt' : 'Refresh may repeat the POST',
  trail: [
    'POST /register',
    redirect ? '303 See Other' : '200 confirmation',
    redirect ? 'GET /tickets/' + id : 'POST response',
  ],
  code: redirect ? 'Location: /tickets/' + id : 'Receipt #' + id + ' rendered from POST',
  note: 'Redirects separate writing from reading. They do not prevent double submissions before the redirect arrives.',
})

export const example6 = (type) => {
  const ok = type !== 'application/pdf'
  return {
    title: ok ? '200 · ' + type : '406 Not Acceptable',
    code: 'Accept: ' + type + '\nVary: Accept' + (ok ? '\nContent-Type: ' + type : ''),
    quote: !ok
      ? 'Available formats · CSV and JSON'
      : type === 'text/csv'
        ? 'bridge,count\nWest,41'
        : '{"bridge":"West","count":41}',
    note: 'This exercise accepts one explicit media type per request and uses a strict negotiation policy.',
  }
}

export const example7 = (state) => {
  const [code, reason] = {
    Withdrawn: ['410 Gone', 'A public retirement record confirms removal.'],
    Unknown: ['404 Not Found', 'There is no known history for this address.'],
    Current: ['200 OK', 'Return the current edition.'],
  }[state]
  return {
    title: code,
    table: [
      ['Public history', 'Action'],
      [state, code],
    ],
    note: reason,
  }
}

export const example8 = (state) => {
  const ok = state === 'Packing'
  return {
    title: ok ? 'Address updated' : '409 Conflict',
    before: 'Gate 4',
    after: ok ? 'Gate 9' : 'Gate 4',
    code: JSON.stringify(ok ? { address: 'Gate 9' } : { code: 'ADDRESS_LOCKED', stage: state }),
    note: ok
      ? 'The parcel is still being packed.'
      : 'The ' + state.toLowerCase() + ' parcel cannot be redirected through the normal editor.',
  }
}
