// Interactive checks for UX rules. All data is local.
export const example1 = ([reserve, loaded]) => (
  <div className="w-paper">
    <b>Stoneware bowl · 24 credits</b>
    <div className="w-row">
      <span className="w-avatar">SB</span>
      <span>One handmade item</span>
    </div>
    <div style={{ minHeight: reserve ? 36 : 0 }}>{loaded ? 'Arrives on Friday' : ''}</div>
    <span className="w-btn w-cta">Buy bowl</span>
    <span className="w-note">
      {reserve ? '36px reserved' : 'Content decides height'} ·{' '}
      {loaded ? 'estimate present' : 'waiting'}
    </span>
  </div>
)

export const example2 = ([z, w]) => (
  <div className="w-paper" style={{ width: w, fontSize: z + '%', containerType: 'inline-size' }}>
    <label style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
      Client
      <input style={{ flex: '1 0 min(10em,100%)' }} readOnly value="Olive Press" />
    </label>
    <div className="w-scroll" tabIndex={0} role="region" aria-label="Invoice line items">
      <table style={{ minWidth: '16em' }}>
        <thead>
          <tr>
            <th>Item</th>
            <th>Qty</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Stamps</td>
            <td>4</td>
            <td>5</td>
          </tr>
        </tbody>
      </table>
    </div>
    <b>Total · 20</b>
  </div>
)

export const example3 = ([pref, show], set) => (
  <div className="w-paper">
    <style>{'@keyframes hbPanelIn{from{opacity:.6;transform:translateX(10%)}}'}</style>
    <div className="w-line">
      <b>Studio light · 07</b>
      <button aria-expanded={show} onClick={() => set(1, !show)}>
        View item
      </button>
    </div>
    {show && (
      <div
        className="w-inset w-stack"
        style={{ animation: pref === 'Reduced' ? 'none' : 'hbPanelIn .25s ease-out' }}
      >
        Available on rack B
        <button
          onClick={(e) => {
            e.currentTarget.closest('.w-paper').querySelector('button').focus()
            set(1, false)
          }}
        >
          Close and return
        </button>
      </div>
    )}
    <small>{pref === 'Reduced' ? 'Immediate change' : 'Short slide when allowed by device'}</small>
  </div>
)
