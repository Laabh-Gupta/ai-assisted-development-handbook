import {
  Selectors,
  Layout,
  Booking,
  Moodboard,
  BrandDemo,
  Chat,
  ChangeSummary,
  Composer,
} from './Design'
import { Waveform, Heatmap, Scores, Ring, Glow } from './Visuals'
import { Review, Address, Queue, Tabs, Pill, Hotspots, Scrolling } from './Experience'
import { Basket, Easing, Gallery, HeroChoices } from './Frontend'
import { ParticleField, MagneticArrow, LetterReveal, Avatar } from './Motion'
import { Model } from './Mesh'
import {
  Tickets,
  Query,
  Reservation,
  Retrieval,
  Debounce,
  UnitTest,
  Cache,
  Limiter,
  Latency,
} from './Engineering'
import { Loading, Optimistic, Empty } from './States'
import './lab.css'

const examples = {
  '21st-design-skill': Selectors,
  'design-anti-slop': Layout,
  'taste-skill': Booking,
  'no-slop-design': Moodboard,
  hallmark: BrandDemo,
  'agent-elements': Chat,
  affectui: ChangeSummary,
  'ai-input': Composer,
  'live-waveform': Waveform,
  'activity-heatmap': Heatmap,
  'skills-progress-dashboard': Scores,
  'progress-ring': Ring,
  glowcard: Glow,
  impeccable: Review,
  'ui-ux-pro-max': Address,
  'no-slop-ui': Queue,
  'animated-tabs': Tabs,
  pillbase: Pill,
  'interactive-hotspots-and-section-links': Hotspots,
  'back-to-top': Scrolling,
  'pointer-touch-and-keyboard-rotation': Model,
  'static-fallback-and-motion-preferences': Model,
  html: () => <Address shipping />,
  css: Gallery,
  reactjs: Basket,
  'emil-kowalskis-skills': Easing,
  neuralbackground: ParticleField,
  magneticcursor: MagneticArrow,
  rainingletters: LetterReveal,
  'lime-scanning-animation': Model,
  'alternative-hero-concepts': HeroChoices,
  'display-modes': Model,
  'illustrated-avatar': Avatar,
  'floating-avatar': Avatar,
  'scroll-to-dock': () => <Scrolling dock />,
  'magnetic-avatar-toggle': Avatar,
  'rest-apis': Tickets,
  sql: Query,
  postgresql: Reservation,
  'streaming-ai': () => <Chat translation />,
  rag: Retrieval,
  javascript: Debounce,
  'unit-testing': UnitTest,
  'perf-01': Cache,
  'perf-02': Debounce,
  'perf-05': Tickets,
  'ux-01': Loading,
  'ux-02': Optimistic,
  'ux-05': Empty,
  'sec-05': Limiter,
  'scale-06': () => <Reservation retry />,
  'ops-07': Latency,
}
export default function Demo({ id }) {
  const Example = examples[id]
  return (
    <div className="lab">
      <Example id={id} />
    </div>
  )
}
