import * as Workshop from './Workshop'
import * as Compare from './Compare'
import * as Practice from './Practice'
import * as Design from './Design'
import * as Visuals from './Visuals'
import * as Experience from './Experience'
import * as Frontend from './Frontend'
import * as Motion from './Motion'
import * as Studio from './Studio'
import * as Mesh from './Mesh'
import * as Engineering from './Engineering'
import * as States from './States'
import * as CaseStudy from './CaseStudy'
import { entryPoint } from './registry'
import './lab.css'
import './showcase.css'

const groups = {
  Workshop,
  Compare,
  Practice,
  Design,
  Visuals,
  Experience,
  Frontend,
  Motion,
  Studio,
  Mesh,
  Engineering,
  States,
  CaseStudy,
}

export default function Demo({ id }) {
  const [file, name, props] = entryPoint(id)
  const Example = groups[file][name]
  return (
    <div className="lab" data-example={id}>
      <Example id={id} {...props} />
    </div>
  )
}
