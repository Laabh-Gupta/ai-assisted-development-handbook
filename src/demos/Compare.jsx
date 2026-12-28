import { useId, useState } from 'react'
import { ChevronsLeftRight, Moon, Sun } from 'lucide-react'
import './compare.css'

// Both views share one silhouette. Clipping the top layer never rescales the scene.
function Lake({ night }) {
  const id = useId().replace(/[^a-z0-9_-]/gi, '')
  const paint = (name) => 'url(#' + id + name + ')'
  const tone = (day, dark) => (night ? dark : day)
  return (
    <svg viewBox="0 0 800 480" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={id + 'sky'} x2="0" y2="1">
          <stop stopColor={tone('#68bbb9', '#101430')} />
          <stop offset=".56" stopColor={tone('#ffdda0', '#34427c')} />
          <stop offset="1" stopColor={tone('#ee8957', '#c27387')} />
        </linearGradient>
        <linearGradient id={id + 'lake'} x2="0" y2="1">
          <stop stopColor={tone('#fbd190', '#5c72ae')} />
          <stop offset="1" stopColor={tone('#137979', '#101837')} />
        </linearGradient>
        <path id={id + 'pine'} d="M-2 0v-12h-15l8-13h-5l9-14h-4l9-21 10 21H6l8 14H9l9 13H2V0Z" />
        <g id={id + 'ridge'}>
          <path
            fill={tone('#cf8054', '#62649c')}
            d="M0 97l93 70 43-37 40 45 46-13 47 42 59-41 49 28 82-98 63 71 43-18 55 49 70-54 110 12v166H0Z"
          />
          <path
            fill={tone('#fff0ca', '#c7d0ee')}
            d="m377 191 82-98 63 71-52-31-11 15-9-9-28 35 5-24Z"
          />
          <path fill={tone('#ac6247', '#474f83')} d="M459 93l42 129 147 3-83-79-43 18Z" />
          <path
            fill={tone('#49796e', '#253865')}
            d="M0 176l82-26 172 100 113-34 69 29 110-26 124-62 58 23 72-60v198H0Z"
          />
          <path
            fill={tone('#15535a', '#17254b')}
            d="m0 176 65 11 50 34 98 12 71 40 142 16 148-28 92-39 134-15v102H0Z"
          />
          <path
            fill={tone('#0d393b', '#101b39')}
            d="M0 215q76 9 185 62l143 22 126-2 150-27 123-30 73-24v94H0Z"
          />
          {Array.from({ length: 65 }, (_, i) => {
            const x = i * 13
            const d = Math.abs(400 - x) / 400
            return (
              <use
                href={'#' + id + 'pine'}
                key={i}
                transform={
                  'translate(' +
                  x +
                  ' ' +
                  (308 - d * 72) +
                  ') scale(' +
                  (0.15 + d * (((i * 13) % 8) / 11 + 0.38)) +
                  ')'
                }
                fill={tone('#0d393b', '#101b39')}
              />
            )
          })}
        </g>
      </defs>
      <path fill={paint('sky')} d="M0 0h800v320H0z" />
      {night ? (
        <>
          {Array.from({ length: 48 }, (_, i) => (
            <circle
              key={i}
              cx={(i * 137) % 790}
              cy={11 + ((i * 47) % 149)}
              r={i % 6 === 0 ? 1.7 : 0.8}
              fill="#fffbd5"
            />
          ))}
          <path fill="#fff6d7" d="M597 49a36 36 0 1 0 43 48 31 31 0 0 1-43-48" />
        </>
      ) : (
        <>
          <circle cx="235" cy="114" r="80" fill="#fff6c2" opacity=".32" />
          <circle cx="235" cy="114" r="55" fill="#fff6c2" />
          <g fill="#fff7d3" opacity=".74">
            <path d="M20 89h187l-37-5-28-8-45-2-39 10Z" />
            <path d="M259 127h155l-33-7-52 2Z" />
          </g>
          <path
            d="M314 72q7-2 14 5 9-9 19-7m-8-18q6-2 10 3 6-6 14-5"
            fill="none"
            stroke="#354f50"
            strokeWidth="2.6"
          />
        </>
      )}
      <use href={'#' + id + 'ridge'} />
      <path fill={paint('lake')} d="M0 308h800v172H0z" />
      <use href={'#' + id + 'ridge'} transform="translate(0 555) scale(1 -.8)" opacity=".29" />
      <g strokeLinecap="round">
        {Array.from({ length: 58 }, (_, i) => (
          <path
            key={i}
            d={
              'M' + ((i * 113) % 778) + ' ' + (315 + ((i * 19) % 160)) + 'h' + (7 + ((i * 23) % 60))
            }
            stroke={tone('#f9edae', '#acb9ed')}
            opacity={i % 5 === 1 ? '.55' : '.22'}
            strokeWidth={i % 3 === 0 ? 2 : 1}
          />
        ))}
        {Array.from({ length: 16 }, (_, i) => (
          <path
            key={i}
            d={
              'M' +
              ((night ? 590 : 224) - i * 2 + ((i * 31) % 29)) +
              ' ' +
              (318 + i * 8) +
              'h' +
              (5 + ((i * 7) % 35))
            }
            stroke={tone('#fff5b2', '#ffdeb7')}
            opacity={1 - i / 20}
            strokeWidth="3"
          />
        ))}
      </g>
      <path
        fill={tone('#103839', '#080e21')}
        d="M0 358l56 14 68 39 90 17 70 52H0zm800 1-91 32-65 3-124 86h280z"
      />
      <g fill={tone('#103839', '#080e21')}>
        {[
          [28, 380, 3.8],
          [88, 408, 2.5],
          [148, 438, 2.2],
          [206, 468, 1.2],
          [776, 393, 3.6],
          [729, 404, 2.2],
          [679, 441, 1.5],
          [646, 458, 1],
        ].map(([x, y, s]) => (
          <use
            key={x}
            transform={'translate(' + x + ' ' + y + ') scale(' + s + ')'}
            href={'#' + id + 'pine'}
          />
        ))}
      </g>
      <g transform="translate(405 374)">
        <path d="M-55 0h119l-16 11h-88z" fill="#181e32" />
        <path d="M0-4v-92l-47 92z" fill={tone('#fffbe0', '#aeafdc')} />
        <path d="M6-4v-74l36 74z" fill={tone('#df7046', '#7877b7')} />
        <path d="M-35 15h89m-67 6h46" stroke={tone('#134449', '#191e44')} strokeWidth="3" />
      </g>
    </svg>
  )
}

export function SplitView({ amount, setAmount }) {
  return (
    <div className="split-view" style={{ '--split': amount + '%' }}>
      <Lake night />
      <div className="split-day">
        <Lake />
      </div>
      <div className="split-marker" aria-hidden="true">
        <span>
          <ChevronsLeftRight size={22} />
        </span>
      </div>
      <input
        type="range"
        min="0"
        max="100"
        value={amount}
        aria-label="Daylight visible"
        aria-valuetext={amount + '% daylight, ' + (100 - amount) + '% night'}
        onChange={(e) => setAmount(Number(e.target.value))}
      />
    </div>
  )
}

export function Compare() {
  const [amount, setAmount] = useState(50)
  return (
    <section className="compare-demo" aria-label="Compare two views of a mountain lake">
      <div className="compare-top">
        <span>
          <Sun size={16} aria-hidden="true" />
          Day
        </span>
        <span>
          <Moon size={16} aria-hidden="true" />
          Night
        </span>
      </div>
      <SplitView amount={amount} setAmount={setAmount} />
      <div className="compare-options">
        {[
          [100, 'Day'],
          [50, 'Split'],
          [0, 'Night'],
        ].map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={amount === value}
            onClick={() => setAmount(value)}
          >
            {label}
          </button>
        ))}
        <span>{amount}% daylight</span>
      </div>
    </section>
  )
}
