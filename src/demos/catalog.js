import { practiceHints } from './practiceHints.js'
// A button appears only when there is a local, interactive example.
export const caseHints = {
  'integration-testing':
    'Replay the booking and compare the replies with the number of records saved.',
  playwright:
    'Choose a filter and page, then switch off history restoration to see the failing browser check.',
  docker:
    'Try the tested package with two queue settings. What happens if the test setting is fixed inside the image?',
  kubernetes: 'Start a replacement copy. Watch when it actually begins receiving requests.',
  cicd: 'Try releasing a different package from the one you tested. Find the step that keeps the old build live.',
  'github-actions':
    'Compare a proposed change with a push to main. Introduce a broken link to stop the release.',
  'aws-ec2':
    'Replace the sample machine. Check that both the program and its files survive the change.',
  'aws-s3':
    'Advance the clock past expiry. Compare an expired link with a request from someone else.',
  vpc: 'Follow a request from a visitor and then from an app server. Check which destination each can reach.',
  'load-balancers':
    'Drain one copy before its replacement is ready. See where the next requests would go.',
  nginx: 'Switch between an image, an order and a live feed. Try buffering the live updates.',
  netlify:
    'Switch between a proposed change and a push to main. Test a failed build with no effect on this real site.',
  render: 'Run a report through a worker and check when a safe download becomes available.',
  groq: 'Compare the two prepared sets of answers. Which team should handle a delivery fee charged twice?',
  'ai-sdk': 'Move the reply slider. Watch when the editor is allowed to replace the original text.',
  langchain: 'Try a charging question for both cameras, then ask about a missing warranty page.',
  'whisper-speech-transcription':
    'Pick the second clip and correct the guest’s name in the sample transcript.',
  'llm-integration':
    'Include or remove an order number and decide whether to keep the proposed summary.',
  'prompt-and-context-personalisation':
    'Change the number of servings, units and language. Check which preferences the assistant receives.',
  'structured-ai-workflows':
    'Adjust an invoice quantity until the stated amount no longer matches the items.',
  'agentic-ai': 'Change permissions or the tool limit and see how far the investigation can go.',
  opencv: 'Change the page angles using the two edge widths. Check the effect of losing a corner.',
  'scikit-learn':
    'Change how messages are split. Look for a repair request that could give away the answer.',
  pytorch: 'Change the number of photos per bottle and decide which objects belong in the test.',
  tensorflow:
    'Switch between a wet weekday and a sunny weekend. Compare this simple estimate with the recorded count.',
  mlflow: 'Compare the same two forecasts over different days. See when the better run changes.',
  dvc: 'Choose different code and data versions and see which files the project needs.',
  kserve: 'Move traffic between two versions and change how often the new model makes a mistake.',
  'model-deployment-and-monitoring':
    'Mark a delivery as unfinished and compare what you can measure before and after arrival.',
  'aws-sagemaker':
    'Compare two sample forecast versions and see how many units the shops should order.',
  'anthropic-skills':
    'Build a reusable basket test by choosing actions. Check how the expected result changes.',
  pstack:
    'Add lines while someone is reading an earlier message, then try the revised scroll rule.',
  ecc: 'Choose the review skills that fit a new invoice filter and read the resulting brief.',
  agile: 'Change the observations from five calendar users and see what to try next.',
  scrum:
    'Complete the missing parts of a rescheduling flow. Look for the first step a customer still cannot finish.',
  waterfall: 'Change the product code or turn off padding. Can the supplier still read the file?',
  python:
    'Enter a real date and a date that does not exist. Watch the accepted rows and error report change.',
  java: 'Try cancelling a parcel before and after it has been sent.',
  c: 'Swap the high byte, then remove a byte to see why the record length matters.',
  'cplusplus-programming':
    'Introduce damaged images and compare how much memory each cleanup strategy leaves behind.',
  typescript:
    'Try to offer a download during an upload. Compare the information available in each state.',
  git: 'Pick files for the next snapshot. Keep the fix and its test together.',
  github: 'Choose what to include with a design change. Read the review checklist as it updates.',
  bun: 'Choose where the service runs and compare the release checks with the generated commands.',
  'vs-code': 'Pause at different lines to see when the total becomes available.',
  'intellij-idea': 'Rename the method and check the setting stored as plain text.',
  'mvc-architecture':
    'Make the book overdue or place a hold. See which part of the library app changes the answer.',
  nodejs:
    'Finish an upload with and without a worker. Compare the upload receipt with the thumbnail status.',
  fastify: 'Try 17, 99 and a word as the author number. Compare each reply.',
  expressjs:
    'Write a sample note, then turn off team membership to see which check stops the request.',
  fastapi: 'Set the end before the start, then make the room unavailable. Compare the messages.',
  uvicorn: 'Disconnect viewers and switch off cleanup. Watch how many subscriptions stay open.',
  'spring-boot':
    'Move the purchase past the last return day and see what changes for an earlier refund.',
  gunicorn: 'Fill all the workers with reports. Move the long jobs into a queue to free a worker.',
  'better-auth': 'Sign out or remove notebook access. See why those lead to different messages.',
  'spring-security':
    'Change the editor’s publication and check whether the edit still goes through.',
  jwt: 'Compare a failed pass check with a valid pass that lacks access to this report.',
  supabase: 'Pick an account, then a household. Only purchases for the member’s homes can appear.',
  mysql: 'Turn the index off and compare the number of records inspected for the same result.',
  mongodb: 'Move house after checkout. Check the receipt with and without its own address.',
  numpy:
    'Compare averaging by day or hour. Watch how counting a missing value as zero changes the answer.',
  pandas: 'Add a duplicate customer. Turn the check off and watch what happens to the sales total.',
  jupyter: 'Change the input before rerunning the calculation. Does the last answer still match?',
  databricks: 'Add damaged receipts to the nightly job and choose how to handle them.',
  pyspark: 'Share parcels between workers and try sending fewer columns. Check the final total.',
  'delta-tables': 'Pick a saved report, then try merging a newer or older delivery event.',
}

export const demos = {
  ...caseHints,
  ...practiceHints,
  'image-comparison-slider':
    'Drag the divider, use the arrow keys or choose a view to compare the same mountain lake by day and night.',
  vite: 'Change the base to ./ and follow the cover URL from the local build to the published folder.',
  'tailwind-css':
    'Change the button’s job, spacing and corners. Watch the list of style names update.',
  streamlit:
    'Filter the shop sales by region, switch the bar chart off and check which rows the CSV contains.',
  spline:
    'Point at the shade, use the tilt slider or freeze the angle. Switch the light on and off.',
  'threejs-and-react-three-fiber':
    'Turn the frame and choose a new paint finish. The angle and zoom stay where you set them.',
  '3d-head-modeling':
    'Turn the model sideways and change feature depth to see why a front view alone can be misleading.',
  'multi-photo-face-reconstruction':
    'Rotate to the side. Compare front-only coverage with multiple views and look for missing areas in blue.',
  '21st-design-skill':
    'Compare two country selectors. Try a long name or search for a place that isn’t listed.',
  'design-anti-slop': 'Reorder an order status page and see how the next action changes.',
  'taste-skill':
    'Adjust a booking dashboard for a full day, an empty calendar, or a narrow screen.',
  'no-slop-design': 'Build a small bookshop moodboard and apply your choices to a catalogue card.',
  hallmark: 'Switch the art direction of a camera rental page while the offer stays the same.',
  'agent-elements': 'Start a sample response, interrupt it, and keep typing a follow-up.',
  affectui: 'Compare storage usage across two months, including a zero or missing baseline.',
  'ai-input': 'Compose a multiline request. Simulate a failed send and recover the draft.',
  'live-waveform': 'Play a simulated voice signal and compare silence with a loud peak.',
  'activity-heatmap': 'Select any day in the activity grid to inspect the ticket count.',
  'skills-progress-dashboard': 'Change a score and compare all three skills on a shared scale.',
  'progress-ring': 'Control an import and switch between known and unknown totals.',
  glowcard: 'Move your pointer across the covers or select one with your keyboard.',
  impeccable: 'Audit a payment error, then apply fixes to the same screen.',
  'ui-ux-pro-max': 'Try a long translated label and recover from an invalid postcode.',
  'no-slop-ui':
    'Filter a work queue and compare the available row actions before and after a review.',
  'animated-tabs': 'Switch between project views using clicks or the left and right arrow keys.',
  pillbase: 'Open the compact menu, pick a section, then try closing the menu with Escape.',
  'interactive-hotspots-and-section-links':
    'Inspect a camera using the hotspots or the equivalent text controls.',
  'back-to-top': 'Scroll the sample article, then return to its first heading with keyboard focus.',
  'pointer-touch-and-keyboard-rotation':
    'Drag the model or rotate it with the buttons and arrow keys.',
  'static-fallback-and-motion-preferences':
    'Compare a rotating object with its static fallback. The controls work in both modes.',
  html: 'Try submitting a native shipping form with an empty field and then a valid address.',
  css: 'Resize a gallery and watch the same content reflow using CSS Grid.',
  reactjs: 'Adjust the quantities in a basket. Each subtotal comes from the same React state.',
  'emil-kowalskis-skills':
    'Open and close a filter panel mid-transition. Compare two different timings.',
  neuralbackground: 'Start or pause a flowing field of particles and change its density.',
  magneticcursor:
    'Approach the arrow with the pointer, then click to advance through the collection.',
  rainingletters: 'Replay a short letter reveal while the accessible heading stays the same.',
  'lime-scanning-animation':
    'Run a single scan across a wireframe and inspect the revealed contours.',
  'alternative-hero-concepts':
    'Compare two illustrations for the same hosting service and headline.',
  'display-modes': 'Inspect one shape as a solid surface, wireframe or set of sampled points.',
  'illustrated-avatar': 'Compare the guide at different sizes and switch to monochrome.',
  'floating-avatar': 'Start the guide’s idle motion. Focus the notes field to pause it.',
  'scroll-to-dock':
    'Scroll inside this article to dock its guide, then scroll back to the introduction.',
  'magnetic-avatar-toggle': 'Hover over the guide and open its preferences with a click or Enter.',
  'rest-apis': 'Step through a paginated ticket response and inspect the next cursor.',
  sql: 'See how joining two collections can multiply totals. Compare the corrected calculation.',
  postgresql:
    'Try booking a seat twice. This local model enforces one booking per seat and performance.',
  'streaming-ai': 'Play a sample translation stream and interrupt it before completion.',
  rag: 'Search a tiny equipment manual. Verify that each answer has a matching source.',
  javascript: 'Type quickly and compare the number of input events and completed searches.',
  'unit-testing':
    'Exercise a free-shipping rule at its exact threshold. Introduce a comparison mistake to see which test catches it.',
  'perf-01':
    'Simulate cache hits, invalidation, expiry and an unavailable cache with a local clock.',
  'perf-02': 'Type quickly and see how a pause reduces the number of search requests.',
  'perf-05': 'Inspect the final page of a ticket list and see when the next cursor disappears.',
  'ux-01': 'Compare the first load, an update and failure using a simulated network.',
  'ux-02': 'Toggle a saved item and simulate a failed write to see the previous value restored.',
  'ux-05':
    'Switch between a first visit, a filtered list, missing permissions and a failed request.',
  'sec-05': 'Try a shared export budget in two workspaces and advance the simulated clock.',
  'scale-06': 'Retry a booking with the same operation key, then submit a different payload.',
  'ops-07': 'Add slow requests to a sample and compare its median with its 95th percentile.',
}

// Simulations run on fixed local data. They never call an external service.
export const simulations = new Set([
  ...Object.keys(caseHints),
  ...Object.keys(practiceHints),
  'vite',
  'tailwind-css',
  'streamlit',
  'spline',
  'threejs-and-react-three-fiber',
  'multi-photo-face-reconstruction',
  'rest-apis',
  'sql',
  'postgresql',
  'rag',
  'streaming-ai',
  'agent-elements',
  'perf-01',
  'perf-02',
  'perf-05',
  'ux-01',
  'ux-02',
  'ux-05',
  'sec-05',
  'scale-06',
  'ops-07',
])
