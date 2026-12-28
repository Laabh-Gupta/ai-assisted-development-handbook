import { useId } from 'react'

// Small, two-ink chapter plates. All linework follows the same 160 × 128 grid.
export default function ChapterArt({ id }) {
  const uid = useId().replaceAll(':', '')
  const hatch = 'url(#h' + uid + ')'
  const dot = 'url(#d' + uid + ')'
  const paper = 'var(--plate-paper)'
  const wash = 'var(--plate-wash)'
  const ink = 'currentColor'
  const windowFrame = (
    <g fill={paper}>
      <rect x="24" y="21" width="104" height="78" rx="5" />
      <path d="M24 36h104M31 29h1m5 0h1m5 0h1M90 29h30" />
    </g>
  )
  const stack = (
    <g>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(0 ${i * 23})`}>
          <path d="M34 28v22a41 14 0 0 0 82 0V28" fill={i === 1 ? wash : paper} />
          <path d="M86 40v23q29-3 30-13V28Q111 37 86 40" fill={hatch} stroke="none" />
          <path d="M46 47v5m5-3v5m5-3v5" />
          {i === 0 && <ellipse cx="75" cy="28" rx="41" ry="14" fill={wash} />}
          {i === 0 && <ellipse cx="75" cy="28" rx="29" ry="8" fill={dot} strokeWidth="1" />}
        </g>
      ))}
    </g>
  )
  let plate
  switch (id) {
    case 'ui-design':
      plate = (
        <g transform="rotate(-8 76 69)">
          <rect x="16" y="30" width="104" height="78" rx="5" fill={hatch} />
          {windowFrame}
          <rect x="32" y="44" width="33" height="45" rx="2" fill={wash} />
          <path d="M32 77l12-16 7 8 6-5 8 10v15H32Z" fill={hatch} />
          <circle cx="54" cy="55" r="4" fill={paper} />
          <path d="M74 48h42m-42 9h33m-33 7h22" />
          <rect x="74" y="74" width="27" height="10" rx="2" fill={ink} />
          <path d="M102 68l12 50 9-18 17 12 6-8-17-12 17-6Z" fill={paper} strokeWidth="2.3" />
          <path d="M108 75l8 32 4-14 20 14 2-3-19-14 14-4Z" fill={dot} stroke="none" />
        </g>
      )
      break
    case 'ux-design':
      plate = (
        <g>
          <path
            d="M31 86C-4 53 63 53 40 17M50 100q47 25 88-11M122 25q24 9 16 24"
            strokeDasharray="3 5"
            fill="none"
          />
          <g transform="rotate(9 86 58)">
            <rect x="58" y="13" width="68" height="100" rx="9" fill={hatch} />
            <rect x="52" y="9" width="68" height="100" rx="9" fill={paper} />
            <path d="M79 16h14m-16 87h18" />
            <rect x="59" y="24" width="54" height="71" rx="2" fill={wash} />
            <circle cx="86" cy="44" r="12" fill={paper} />
            <circle cx="86" cy="41" r="4" fill={hatch} />
            <path d="M77 51q9-11 18 0M70 64h32m-27 6h22" />
            <rect x="68" y="78" width="36" height="10" rx="5" fill={ink} />
          </g>
          <circle cx="48" cy="69" r="28" fill={paper} strokeWidth="2.3" />
          <path d="M32 92L14 113l-6-5 19-21" fill={hatch} />
          <circle cx="48" cy="69" r="23.5" fill={dot} />
          <path d="M36 70l8 8 15-18" strokeWidth="4" fill="none" />
        </g>
      )
      break
    case 'frontend':
      plate = (
        <g>
          <path d="M25 27l8-5h94l8 6v67l-8 5H31Z" fill={hatch} />
          <rect x="22" y="27" width="106" height="73" rx="5" fill={paper} />
          <path d="M22 40h105M29 34h1m5 0h1m5 0h1" />
          <path d="M58 55L42 69l16 12m34-26 16 14-16 12M83 49L68 87" fill="none" strokeWidth="4" />
          <path d="M22 96H128l18 13v4H8v-4Z" fill={wash} />
          <path d="M8 109h138m-90 0 5-5h28l7 5" />
          <path d="M113 11v14m-7-7h14M132 48h15m-8-7v14" />
          <path d="M120 66q2 17 16 18-14 2-16 17-2-15-16-17 14-1 16-18Z" fill={paper} />
        </g>
      )
      break
    case 'backend':
      plate = (
        <g>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(0 ${i * 28})`}>
              <path d="M20 35l26-18h94l-25 18Z" fill={dot} />
              <path d="M115 35l25-18v20l-25 18Z" fill={hatch} />
              <rect x="20" y="35" width="95" height="20" rx="2" fill={paper} />
              <circle cx="31" cy="45" r="3" fill={ink} />
              <circle cx="42" cy="45" r="3" fill={wash} />
              <path d="M76 42v6m5-6v6m5-6v6m5-6v6m5-6v6m5-6v6" />
            </g>
          ))}
        </g>
      )
      break
    case 'databases':
      plate = (
        <g>
          {stack}
          <path d="M18 22v78h16M137 28v58h-15" fill="none" strokeDasharray="3 4" />
          <circle cx="18" cy="21" r="4" fill={ink} />
          <circle cx="137" cy="24" r="4" fill={ink} />
          <path d="M122 77l19 11v21l-19 11-19-11V88Z" fill={paper} />
          <path d="M103 88l19 10 19-10-19-11Z" fill={wash} />
          <path d="M122 98v22l19-11V88Z" fill={hatch} />
        </g>
      )
      break
    case 'ai':
      plate = (
        <g>
          {[0, 60, -60].map((angle) => (
            <ellipse
              key={angle}
              cx="79"
              cy="64"
              rx="65"
              ry="23"
              fill="none"
              transform={`rotate(${angle} 79 64)`}
            />
          ))}
          <circle cx="79" cy="64" r="19" fill={paper} />
          <circle cx="79" cy="64" r="17" fill={hatch} />
          <path d="M65 64q13 0 14-15 1 14 14 15-13 1-14 15-1-14-14-15Z" fill={paper} />
          <circle cx="135" cy="76" r="6" fill={ink} />
          <circle cx="39" cy="35" r="6" fill={ink} />
          <circle cx="79" cy="102" r="6" fill={paper} />
          <path d="M128 14v14m-7-7h14M24 93v10m-5-5h10" />
        </g>
      )
      break
    case 'tools':
      plate = (
        <g transform="rotate(7 80 64)">
          <rect x="37" y="14" width="85" height="94" rx="5" fill={hatch} />
          <rect x="30" y="9" width="85" height="94" rx="5" fill={paper} />
          <path d="M30 21h85M38 15h1m5 0h1m5 0h1M43 34h25m-15 9h44m-44 8h32m-42 9h25" />
          <path d="M49 77h37q15 0 15 15v15M50 77v29" fill="none" strokeWidth="3" />
          <path d="M101 93q0-16 16-16h13V58" fill="none" strokeWidth="3" />
          {[
            [49, 77],
            [50, 106],
            [101, 107],
            [130, 58],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="9" fill={wash} strokeWidth="2.5" />
          ))}
        </g>
      )
      break
    case 'deployment':
      plate = (
        <g>
          <path
            d="M26 89C3 77 11 46 32 45 32 26 57 13 73 24c26-28 61-3 56 22 32 1 31 46 4 46H32Z"
            fill={hatch}
          />
          <path
            d="M25 81C4 72 8 44 34 42 38 25 56 18 71 27c23-27 58-7 53 19 32 0 31 38 6 38H29Z"
            fill={paper}
          />
          <path d="M61 72l22-22 21 22h-13v35h-17V72Z" fill={wash} />
          <path d="M74 107h17l5-4V72h8L83 50v57" fill={hatch} />
          <path d="M39 93v17m-8-8h16m70-13v27m10-25v18" />
        </g>
      )
      break
    case 'production':
      plate = (
        <g transform="rotate(-9 80 64)">
          <rect x="37" y="16" width="85" height="99" rx="5" fill={hatch} />
          <rect x="32" y="11" width="85" height="99" rx="5" fill={paper} />
          <rect x="55" y="5" width="40" height="14" rx="3" fill={wash} />
          {[0, 22, 44].map((k) => (
            <path
              key={k}
              d="M46 36l4 4 9-10M68 35h36M68 41h22"
              transform={`translate(0 ${k})`}
              fill="none"
              strokeWidth="2.4"
            />
          ))}
          <circle cx="115" cy="94" r="24" fill={wash} />
          <path d="M103 94l8 8 15-17" fill="none" strokeWidth="4" />
        </g>
      )
      break
  }
  return (
    <svg
      data-ink={id}
      className="chapter-art"
      viewBox="0 0 160 128"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <pattern id={'h' + uid} width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="4" fill={wash} stroke="none" />
          <path d="M-1 1l2-2M0 4l4-4m-1 5 2-2" strokeWidth=".85" />
        </pattern>
        <pattern id={'d' + uid} width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r=".65" fill={ink} stroke="none" />
        </pattern>
      </defs>
      <g opacity=".6" strokeWidth="1">
        <path d="M15 15h8m-4-4v8M140 102h9m-4.5-4.5v9" />
        <circle cx="10" cy="68" r="1" />
        <circle cx="139" cy="13" r="1.4" />
      </g>
      {plate}
    </svg>
  )
}
