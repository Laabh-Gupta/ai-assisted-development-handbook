import {
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  Bookmark,
  Clock3,
  Trash2,
  Check,
  Minus,
} from 'lucide-react'
import './figures.css'

function Save({ values: [state, reduce], report }) {
  const Icon = state === 'Saved' ? Bookmark : state === 'Failed' ? AlertCircle : Clock3
  return (
    <div className="fig-row">
      <span
        key={state + String(reduce)}
        className={'fig-action ' + (reduce ? '' : state === 'Saved' ? 'fig-pop' : 'fig-fade')}
      >
        <Icon size={17} fill={state === 'Saved' ? 'currentColor' : 'none'} />
        {report.Label}
      </span>
    </div>
  )
}

function Booking({ values: [language, size], report }) {
  const rtl = language === 'Arabic'
  return (
    <div
      dir={rtl ? 'rtl' : 'ltr'}
      lang={{ Arabic: 'ar', English: 'en', German: 'de' }[language]}
      className="fig-booking"
      style={{ fontSize: (13 * size) / 100 }}
    >
      <span className="fig-action">
        {report.Action}
        {rtl ? <ArrowLeft size={17} /> : <ArrowRight size={17} />}
      </span>
    </div>
  )
}

export default {
  'accessible-form-controls': ({ values: [visible, linked] }) => (
    <div className="fig-dialog">
      {visible && <strong>Delivery postcode</strong>}
      <div className="fig-input">BA1</div>
      <div className={'fig-row ' + (linked ? '' : 'fig-orphan')}>
        <AlertCircle size={16} />
        Enter a complete postcode
      </div>
    </div>
  ),
  'screen-reader-testing': ({ values: [product, named, announce], report }) => (
    <div className="fig-dialog">
      <div className="fig-row">
        <strong>{product}</strong>
        <Trash2 size={16} />
      </div>
      <div className="fig-quote">{named ? report.Button : 'Remove'}</div>
      {announce && (
        <div className="fig-row">
          <Check size={15} />
          {report.Feedback}
        </div>
      )}
    </div>
  ),
  'wcag-audit-planning': ({ values: [count, keys, zoom] }) => (
    <div className="fig-dialog">
      {[
        ['Scan', count ? count + ' to check' : 'Passed'],
        ['Keyboard', keys],
        ['Zoom', zoom],
      ].map(([label, state]) => (
        <div key={label} className="fig-row">
          {state === 'Passed' ? (
            <Check size={16} />
          ) : state === 'Untested' ? (
            <Minus size={16} />
          ) : (
            <AlertCircle size={16} />
          )}
          <strong>{label}</strong>
          <span>{state}</span>
        </div>
      ))}
    </div>
  ),
  'ios-accessibility-and-localisation': Booking,
  'web-interface-review': ({ values: [phase, focus, progress], report }) => (
    <div className="fig-row">
      <span className={'fig-action ' + (focus ? 'is-focused' : '')}>
        {phase === 'Working' && progress && <Clock3 size={16} />}
        {report.Button}
      </span>
    </div>
  ),
  'microinteraction-design': Save,
  'plain-language-editing': ({ report }) => (
    <div className="fig-dialog">
      <div className="fig-row">
        <AlertCircle size={16} />
        <strong>Upload paused</strong>
      </div>
      <span>{report.Revision}</span>
    </div>
  ),
}
