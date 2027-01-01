// Collapse spelling variants and common ways of describing the same thing.
// Keep distinct intents (for example, payments and permissions) separate.
const families = [
  'crop crops cropping cropped',
  'edit edits editing edited',
  'rename renames renamed renaming',
  'overwrite overwrites overwriting overwritten overwrote',
  'category categories',
  'boundary boundaries cutoff cutoffs',
  'cluster clusters clustering clustered',
  'warn warns warned warning warnings',
  'close closes closing closed',
  'drain draining drained drains',
  'face faces',
  'choose choosing chosen chose',
  'stale outdated',
  'migrate migrated migrating migration migrations',
  'clear clears cleared clearing',
  'beginner beginners novice novices newcomers newcomer',
  'flaky flakey intermittent intermittently',
  'handoff handover handoffs handovers',
  'diagram diagrams diagramming',
  'homepage homepages',
  'api apis',
  'ai chatgpt llm llms',
  'website webpage webpages site sites websites',
  'app apps application applications',
  'user users person people peoples visitor visitors customer customers client clients',
  'frontend frontends',
  'backend backends',
  'ui interface interfaces',
  'mobile phone phones smartphone smartphones',
  'desktop computer computers laptops laptop',
  'image images photo photos picture pictures pic pics photograph photographs',
  'visual visuals visually',
  'colour colours colored coloured color colors',
  'responsive responsiveness reflow',
  'adapt adapts adjust adjusts',
  'fit fits fitting',
  'zoom zoomed zooming',
  'sideways horizontal horizontally',
  'overflow overflows overflowing overflowed',
  'break breaks broken breaking broke',
  'messy clutter cluttered crowded',
  'beautiful beauty attractive polished professional elegant premium aesthetic gorgeous prettier pretty nice nicer stylish fancy stunning',
  'ugly bland generic boring',
  'design designs designed designing',
  'inspiration inspo references reference',
  'example examples sample samples demo demos',
  'animate animated animating animation animations motion',
  'move moving moved moves movement',
  'smooth smoother smoothly fluid',
  'transition transitions transitioning',
  'effect effects',
  'hover hovering hovers hovered mouseover',
  'pointer cursor mouse',
  'glow glows glowing glowy',
  'follow follows following chase chases',
  'light lights lighting',
  'highlight highlights highlighted highlighting',
  'card cards tile tiles',
  'round circle circles circular ring rings',
  'progress completion percentage percent',
  'load loads loading loaded',
  'upload uploads uploaded uploading',
  'download downloads downloading downloaded',
  'spin spins spinning rotate rotating turns rotation rotations',
  'object objects',
  '3d dimensional',
  'background backgrounds backdrop',
  'dots dot particles particle',
  'avatar avatars mascot mascots',
  'buttons button btn',
  'scroll scrolling scrolled scrolls',
  'click clicks clicked clicking tap taps tapping pressed press',
  'menu menus dropdown dropdowns',
  'nav navigation navbar',
  'tab tabs',
  'message messages messaging',
  'reply replies response responses answer answers answering',
  'chat conversation conversations chatbot chatbots chatting',
  'type typing typed',
  'letter letters character characters',
  'audio sound sounds voice speech',
  'recording recordings recorded',
  'transcribe transcription transcript transcripts transcribing',
  'calendar calender',
  'graph chart charts graphs',
  'dashboard dashboards',
  'component components',
  'metrics metric',
  'view views',
  'screen screens',
  'accessibility accessible a11y',
  'keyboard keyboards',
  'layout layouts',
  'page pages',
  'signin login logins authenticate authentication auth',
  'logout signout',
  'signup register registration',
  'access permission permissions authorisation authorization authorise authorize',
  'unauthorized unauthorised forbidden denied restricted',
  'role roles',
  'owner ownership owns own',
  'hide hidden hiding hides',
  'private privacy confidential sensitive',
  'protect protecting protects protected protection secure security safely safe safety securing',
  'password passwords passwd pwd',
  'credential credentials',
  'secret secrets',
  'key keys',
  'expose exposed exposing leak leaking leaked leaks',
  'token tokens',
  'session sessions',
  'cookie cookies',
  'store stores stored storing storage save saves saving saved',
  'hash hashes hashing hashed',
  'request requests requesting call calls called calling hit hits hitting',
  'server servers',
  'database databases db dbs',
  'query queries querying queried',
  'record records rows row',
  'read reads reading',
  'fetch retrieve retrieves fetching fetched',
  'speed faster fast quickly quick speedup accelerate snappy',
  'efficient efficiency optimise optimize optimizing optimisation optimization',
  'slow slowest slowdown lag lags lagging sluggish laggy slowly slower',
  'time times timing',
  'latency delay delays delayed duration delaying',
  'performance perf',
  'cache caches cached caching cacheing',
  'repeat repeats repeated repeatedly repeating frequent frequently',
  'same identical',
  'again retry retries retrying retried resubmit',
  'duplicate duplicates duplicated twice double multiple',
  'payment payments paying pay charged charge charges charging billing checkout billed',
  'order orders',
  'submit submitted submitting submission',
  'many lot lots high heavy huge massive',
  'spike spikes surge',
  'simultaneous simultaneously concurrent concurrency',
  'limit limits limiting limited restrict restricts restricting throttle throttling cap quota',
  'abuse abusing abusive spam spamming spammer flood flooding excessive bots bot hammer hammering overloaded overloading',
  'stop stops stopping prevent preventing prevents avoid avoiding block blocking blocks',
  'reduce reduces reducing cut',
  'compress compressed compressing compression shrink shrinking',
  'large larger big bulky',
  'small smaller tiny',
  'batch batched batches batching',
  'wait waits waiting',
  'jump jumps jumped jumping shift shifts shifting shifted bounce',
  'appear appearing appears',
  'placeholder placeholders skeleton skeletons shimmer shimmering',
  'blank empty nothing',
  'spinner spinners loader loaders',
  'instant instantly immediate immediately rightaway',
  'reverse reversible undo revert reverting rollback rolledback',
  'update updates updating updated',
  'error errors fail failed fails failure failures failing wentwrong',
  'crash crashes crashed crashing dies died',
  'timeout timeouts timedout',
  'hang hangs hung hanging endless stuck freeze freezes frozen forever',
  'service services',
  'external thirdparty',
  'outage outages unavailable offline downtime dead unresponsive',
  'balance balancing balanced spread split distribute distributing',
  'healthy health readiness',
  'instance instances replica replicas copies',
  'scale scales scaled scaling scalable scalability',
  'queue queued queues queueing enqueue',
  'job jobs task tasks',
  'worker workers',
  'data information',
  'file files',
  'delete deleted deletion erased erase erases erasing',
  'lost loss losing lose missing',
  'restore restores restoring restoration recover recovery recovered recoverable',
  'backup backups',
  'monitor monitoring observe observability',
  'track tracks tracking trace tracing traces',
  'log logging logs logged',
  'bug bugs debug debugging',
  'check checks checking verify verifies verification validate validation validating test tests testing tested',
  'deploy launch launching launched deployed deploying deployment deployments publish publishing published ship shipping release releases releasing',
  'host hosted hosting hosts',
  'automatic automatically automate automation automated auto',
  'continuous continuously',
  'pipeline pipelines',
  'push pushes pushing pushed',
  'change changes changed changing',
  'program programme programming coding code',
  'python py',
  'javascript js',
  'typescript ts',
  'postgres postgresql',
  'mongodb mongo',
  'k8s kubernetes',
  'aws amazon',
  'react reactjs',
  'node nodejs',
  'express expressjs',
  'tailwind tailwindcss',
  'github gh',
  'e2e endtoend',
  'doc documents docs document documentation',
  'pdf pdfs',
  'model models',
  'train trained training',
  'predict predicts prediction predictions',
  'learn learning',
  'version versions versioning',
  'team teammates teams',
  'practice practise',
  'analyse analyze analysis analytics',
  'report reports',
  'display displaying displays',
  'match matches matching relevant relevance',
  'search searches searching lookup',
  'nearby related similar',
  'cost expensive costly costs',
  'email emails mail',
  'number numbers figure figures',
  'compare comparing compared comparison',
  'arrow arrows',
  'typewriter typewriting',
  'keystroke keystrokes keypress keypresses',
  'send sends sent sending fire fires firing trigger triggers triggered triggering',
  'incorrect inaccurate incorrectly inaccurately',
  'result results',
  'keyword keywords',
  'prompt prompts prompting',
  'input inputs',
  'table tables',
  'column columns',
  'notebook notebooks',
  'array arrays',
  'star stars constellation',
  'mic microphone',
  'readable readability',
  'contribution contributions',
  'shine shines shining shiney shiny',
  'capsule pill',
  'line lines',
  'issue issues problems problem wrong',
  'receive receives receiving',
  'format formats',
  'arrive arriving arrives',
  'feedback review reviewing critique audit auditing',
  'container containers containerize containerization containerise containerisation',
  'booking bookings reservation reservations',
  'purchase buy buying purchases bought',
  'product products',
  'item items',
  'account accounts',
  'machine machines',
  'route routes routing routed',
  'admin administrator admins administrators',
  'id identifier identifiers',
  'tool tools tooling',
  'recommend recommendations',
  'status statuses',
  'function functions',
  'library libraries',
  'network networks internet wifi',
  'programmer developer developers',
  'endpoint endpoints',
  'microservice microservices',
  'statement statements',
  'custom customized customised customize customise',
  'assistant assistants',
  'personalise personalize personalisation personalization tailor tailored',
  'hallucination hallucinate hallucinations hallucinating',
  'parameter parameterized parameterised parameters',
  'detect detecting detection',
  'development dev',
  'style styles styling styled',
  'async asynchronous asynchronously',
  'class classes',
  'hacker hackers intruder intruders',
  'prepare preparing preparation',
  'algorithm algorithms',
  'combine combines combined combining',
  'stream streams streaming streamed',
  'embedding embeddings vector vectors',
  'address addresses',
  'clean cleanup cleaning cleaned',
  'textbox textarea',
  'generate generates generated generating generation',
  'place placed placing',
  'connection connections connectivity',
  'drop drops dropped dropping',
  'different separate separately',
  'long lengthy',
  'language languages',
  'production prod',
  'rbac rolebased',
  'pagination paginate paginated paging',
  'optimistic optimistically',
]
export const forms = new Map()
for (const family of families) {
  const words = family.split(' ')
  for (const word of words) forms.set(word, words[0])
}

// Ignore conversational scaffolding. Phrases with technical meaning are joined first.
const skip = new Set(
  (
    'a an the i me my mine our we us you your yours their theirs them they he she his her it its ' +
    'that this those these who which what where whenever when why how can cant should do does dont doesnt ' +
    'did would could will want need please help am are is be being been was were has have had having ' +
    'got get gets getting at on of in to by and or from for with without into via as out up than then ' +
    'like so but just still really only much very too while using use used something some about there ' +
    'also any whatever every each all other more such if not anyones anyone someone somebody thing things ' +
    'make makes making build building create creating way ways give suggest show shows tell explain looking ' +
    'best good better fix fixing add adding right let lets able allow enable put implement implementation ' +
    'work working works properly happen happens happening trying try keep keeps keeping set setting ' +
    'skill skills rule rules guide guides walkthrough walkthroughs chapter chapters handbook one down go going first accidentally made taken know knowing think given ' +
    've ll re im ive isn arent isnt wont thats s t d m basically stuff sure seem seems simply available easily entire whole end possible instead comes coming find finding'
  ).split(' '),
)

export function clean(text) {
  return text
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/\bc\+\+/g, 'cplusplus')
    .replace(/\bc#/g, 'csharp')
    .replace(/\bn\s*(?:\+|plus)\s*(?:1|one)\b/g, 'nplusone')
    .replace(/\b(\d+)(?:th)?\s*(?:percentile|%)/g, 'p$1')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

export function tokenize(value) {
  return clean(value)
    .replace(/\b(?:sign|log)(?:ged|ging|ned|ning)? (in|out)\b/g, 'sign$1')
    .replace(/\b(?:java|type) script\b/g, (name) => name.replace(' ', ''))
    .replace(/\bthree js\b/g, 'threejs')
    .replace(/\b(?:three d|three dimensional)\b/g, '3d')
    .replace(/\b(?:application programming interface|restful)\b/g, 'api')
    .replace(/\bartificial intelligence\b/g, 'ai')
    .replace(/\b(?:key press(?:es)?|key(?:board)? strokes?)\b/g, 'keystroke')
    .replace(/\b(?:go |scroll |jump )back up\b/g, 'top')
    .replace(
      /\b(?:across|for|on|to) (?:different|all|various|multiple) devices\b/g,
      'responsive screens',
    )
    .replace(/\b(?:after|on|for) (?:every|each) (?:call|request|visit)\b/g, 'repeated request')
    .replace(/\b(?:get|bring) (?:my |our |the )?(?:data|files|records) back\b/g, 'recover data')
    .replace(
      /\b(?:making|made|makes?|inventing) (?:things |stuff |facts |answers )?up\b/g,
      'hallucination',
    )
    .replace(
      /\b(?:not|isnt|wasnt) (?:answering |responding |working )?(?:right|correct|correctly|accurate|accurately)\b/g,
      'incorrect',
    )
    .replace(
      /\b(?:isnt|not|doesnt|never|stops?|wont|is not|fails? to) (?:responding|answering|replying|repl(?:y|ies)|responds?|answers?)\b/g,
      'timeout',
    )
    .replace(/\b(?:never ending|takes? ages|takes? forever|taking forever)\b/g, 'hang')
    .replace(
      /\b(?:hang|slow wait|slow) (?:to |when )?(?:open|load|opening|loading)\b/g,
      'slow load',
    )
    .replace(/\b(?:go|goes|went|going|is|are) down\b/g, 'outage')
    .replace(/\b(?:taking|takes|take) (?:so |too |a |a very )?long\b/g, 'slow wait')
    .replace(/\b(?:too much|too many) (?:stuff|things|elements)\b/g, 'clutter')
    .replace(/\b(?:ai|chatgpt|chatbot) (?:like )?typing\b/g, 'ai streaming')
    .replace(
      /\b(?:letter by letter|word by word|(?:one )?(?:word|letter|token) at a time)\b/g,
      'streaming',
    )
    .replace(/\b(?:live site|live website)\b/g, 'production website')
    .replace(/\b(?:nobody|no one) else\b/g, 'private')
    .replace(/\bchat gpt\b/g, 'ai')
    .replace(/\b(?:on its own|by itself|without help)\b/g, 'autonomous')
    .replace(/\blook up\b/g, 'search')
    .replace(/\b(?:a few )?at a time\b/g, 'batch')
    .replace(/\b(?:2|two) (?:times|occasions)\b/g, 'twice')
    .replace(/\b(?:what|something) went wrong\b/g, 'investigate error')
    .replace(/\b(?:production ready|ready for production)\b/g, 'production readiness')
    .replace(/\b(?:401|403)\b/g, 'unauthorized access')
    .replace(/\b(?:503|504)\b/g, 'service outage')
    .replace(
      /\b(?:2|two) (orders|payments|bookings|charges|copies|emails|records|messages|requests|clicks)\b/g,
      'duplicate $1',
    )
    .replace(/\b(?:2|two|several) (?:people|users|customers)\b/g, 'simultaneous users')
    .replace(/\b(?:data loss|lose data|lost data)\b/g, 'data recovery')
    .replace(
      /\b(?:peoples|other users|another users?|another persons?|other accounts?) (?:records?|data|info|files|accounts?)\b/g,
      'owner data',
    )
    .replace(
      /\b(?:go|going|goes|went|take|put|make)(?: (?:it|(?:my |our |the |a |an )?(?:site|website|app|frontend)))? live\b/g,
      'deploy website',
    )
    .replace(/\bmore than once\b/g, 'twice')
    .replace(/\bhttp only\b/g, 'httponly')
    .replace(/\bsign up\b/g, 'signup')
    .replace(/\b(?:back|backing) up\b/g, 'backup')
    .replace(/\b(?:roll|rolling|rolled) back\b/g, 'rollback')
    .replace(/\btime(?:d|s)? out\b/g, 'timeout')
    .replace(/\b(?:third|3rd) party\b/g, 'thirdparty')
    .replace(/\b(?:end to end|e2e)\b/g, 'e2e')
    .replace(/\bci cd\b/g, 'cicd')
    .replace(/\b(react|node|express) js\b/g, '$1')
    .replace(/\b(front|back) end\b/g, '$1end')
    .replace(/\b3 d\b/g, '3d')
    .replace(/\bwire frame\b/g, 'wireframe')
    .replace(/\bweb site\b/g, 'website')
    .replace(/\bweb page\b/g, 'page')
    .replace(/\bright away\b/g, 'instantly')
    .replace(/\b(?:cannot|cant|unable to) (?:see|open)\b/g, 'denied')
    .replace(/\b(?:someone|anyone|everyone) elses?\b/g, 'owner')
    .replace(/\b(?:at (?:the )?same time|at once)\b/g, 'simultaneous')
    .replace(/\b(?:over and over|again and again|every time)\b/g, 'repeated')
    .replace(/\b(?:go|goes|went) wrong\b/g, 'error')
    .replace(/\b(?:use|take|taking|spend|spending|takes?) less time\b/g, 'speed')
    .replace(/\b(?:should be less|too long)\b/g, 'slow')
    .split(' ')
    .filter((word) => word && !skip.has(word) && !/^\d{1,2}$/.test(word))
    .map((word) => forms.get(word) || word)
}
