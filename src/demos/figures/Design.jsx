import { Archive, ChevronRight, Eye, TrainFront, Clock, UserRound, MoveRight } from 'lucide-react'
import './figures.css'

function Rail({ values: [device, empty], report }) {
  return (
    <div className={'figure-rail ' + (device === 'Phone' ? 'stacked' : '')}>
      <div className="fig-row">
        <TrainFront size={18} />
        <strong>Oxford</strong>
        <MoveRight size={14} /> Bath
      </div>
      {empty ? (
        <div className="fig-row">No trains on this date</div>
      ) : (
        <div className="fig-row">
          <b>08:12</b>
          <span>1h 24m</span>
          <strong>£28</strong>
        </div>
      )}
      <div className="fig-action">{report.Action}</div>
    </div>
  )
}

function Layout({ values: [mode, surface] }) {
  return (
    <div
      className={
        'fig-page ' +
        (mode === 'Editorial' ? 'is-serif ' : '') +
        (surface === 'Raised' ? 'is-raised' : '')
      }
    >
      <div>Field journal</div>
      {['The morning ferry', 'A walk in the dunes'].map((title, i) => (
        <div className="fig-row" key={title}>
          <i className={'fig-paint style-' + i} />
          <strong>{title}</strong>
        </div>
      ))}
    </div>
  )
}

function Catalog({ values: [n, mode] }) {
  if (!n) return <div className="fig-muted">No prints in this collection</div>
  return (
    <div className={'fig-catalog ' + (mode === 'Grid' ? 'grid' : '')}>
      {Array.from({ length: n }, (_, i) => (
        <div key={i} className="fig-row">
          <i className={'fig-paint style-' + (i % 4)} />
          Print {i + 1}
        </div>
      ))}
    </div>
  )
}

export default {
  'tailwind-theme-variables': ({ values: [radius, brand] }) => (
    <div className="fig-row">
      <span
        style={{
          borderRadius: radius,
          background: { Ink: '#202631', Ocean: '#075985', Plum: '#701a75' }[brand],
        }}
        className="fig-action"
      >
        Reserve a place <ChevronRight size={15} />
      </span>
    </div>
  ),
  'shadcn-ui-components': ({ values: [action, cancel], report }) => (
    <div className="fig-dialog">
      {action.startsWith('Archive') ? <Archive size={18} /> : <Eye size={18} />}
      <strong>{report.Heading}</strong>
      <div className="fig-row">
        {cancel && <span className="fig-action quiet is-focused">Cancel</span>}
        <span className="fig-action">{action.split(' ')[0]}</span>
      </div>
    </div>
  ),
  'ui-prompt-refinement': Rail,
  'site-planning-with-sitemd': ({ values: [offer, profiles], report }) => (
    <div className="fig-dialog">
      <div className="fig-muted">Clay Studio</div>
      <strong>{offer}</strong>
      {profiles && (
        <span className="fig-row">
          <UserRound size={15} />
          Meet the teachers
        </span>
      )}
      <span className="fig-action">
        {offer === 'Public classes' ? <Clock size={15} /> : null}
        {report.Action}
      </span>
    </div>
  ),
  'stitch-design-handoff': Layout,
  'extract-a-design-system-from-code': ({ values: [gap, n] }) => (
    <div className="fig-dialog">
      <div className="fig-row" style={{ gap }}>
        {['Home', 'Shop', 'Info'].map((t) => (
          <b key={t}>{t}</b>
        ))}
      </div>
      <div className="fig-row" style={{ gap: 12 }}>
        {Array.from({ length: n }, (_, i) => (
          <i key={i} className={'fig-paint style-' + (i % 4)} />
        ))}
      </div>
    </div>
  ),
  'stitch-to-react': Catalog,
}
