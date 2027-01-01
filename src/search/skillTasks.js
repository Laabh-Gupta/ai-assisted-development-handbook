import { fieldTasks } from './fieldTasks.js'
// Short descriptions readers might use. The closest one can appear under a result.
export const skillTasks = {
  ...fieldTasks,
  'focal-points-in-image-crops': [
    'Keep faces visible when a profile photo is cropped to a square.',
    'The banner cuts off the subject on smaller screens.',
  ],
  'returning-focus-after-a-dialog': [
    'I lose my place when a modal closes. How do I return the keyboard cursor to the button?',
  ],
  'warning-about-an-unsaved-draft': [
    'Warn people that they could lose their draft if they leave with unsaved edits.',
  ],
  'parameterising-boundary-tests': [
    'Check the exact cutoff and the values on either side of it in one test.',
  ],
  'testing-time-dependent-behaviour-with-a-fake-clock': [
    'Test a timeout instantly instead of waiting for a slow timer to finish.',
  ],
  'one-hot-encoding-with-unseen-categories': [
    'What if a machine learning model sees a category that was missing from the training data?',
  ],
  'inspecting-the-elbow-in-cluster-cost': [
    'Choose the number of clusters for k-means by comparing the improvement at each step.',
  ],
  'estimating-how-long-a-backlog-will-take-to-drain': [
    'Estimate how long it will take workers to clear the remaining queue.',
  ],
  '21st-design-skill': [
    'Find a library of good-looking components to try on a new page.',
    'Find ready-made UI components and compare designs before coding.',
    'Browse 21st.dev for inspiration and pick a component that fits the screen.',
    'Ask an AI designer for several versions of the same control.',
    'Use AI to generate a UI or discover existing components for a landing page.',
  ],
  'design-anti-slop': [
    'Make a cluttered page easier to scan by putting the important part first.',
    'Fix messy layouts, weak visual hierarchy and generic AI designs.',
    'Decide what belongs above the fold.',
    'Reduce visual clutter when a layout has too many competing elements.',
  ],
  'taste-skill': [
    'Give a landing page or dashboard a polished, professional look.',
    'Improve spacing, typography and layout so a page feels less generic.',
    'Make an AI-generated website look more premium.',
    'Give a website a beautiful design with considered typography and spacing.',
    'Make a plain website look more attractive and less like a template.',
  ],
  'no-slop-design': [
    'Start with reference images and a mood board before building a website.',
    'Choose colours, fonts and a visual direction from design inspiration.',
    'Get away from a generic AI-generated look.',
  ],
  hallmark: [
    'Design a distinctive brand website or a memorable product landing page.',
    'Build a consistent visual identity around a logo, colours and type.',
    'Make a marketing page stand out.',
  ],
  'agent-elements': [
    'Build a chatbot interface with conversation history and reply controls.',
    'Show AI messages as they arrive and let users stop an answer.',
    'Design a chat like an AI assistant with message bubbles.',
    'Build an AI chatbot with a message history and controls to stop streaming.',
  ],
  affectui: [
    'Mark a number with a green up arrow or red down arrow to show a change.',
    'Show how much a metric has gone up or down since last week.',
    'Add trend arrows, percentage changes and KPI cards to an analytics dashboard.',
  ],
  'ai-input': [
    'Build a chat input that grows as you type and keeps a failed message.',
    'Add a multiline prompt box with suggestions and a send button.',
    'Write a message, use Shift Enter for a new line and retry without losing the draft.',
    'Let a user ask an AI a question from a prompt bar or chat box.',
    'Expand a chat text field as someone types a longer question.',
  ],
  'live-waveform': [
    'Show moving sound bars while someone speaks into a microphone.',
    'Visualise audio volume and silence during a voice recording.',
    'Make a live music or speech waveform.',
  ],
  'activity-heatmap': [
    'Show a GitHub-style contribution graph with coloured calendar squares.',
    'Track daily habits, streaks and gaps in activity over time.',
    'See which days are busiest in a heat map.',
  ],
  'skills-progress-dashboard': [
    'Show a learner’s strengths, weak spots and scores with progress bars.',
    'Track skill levels and compare grades across several subjects.',
    'Display course completion and performance in a student dashboard.',
  ],
  'progress-ring': [
    'Use a circular progress bar to show how much of an upload is done.',
    'Show a percentage inside a filling circle while a job runs.',
    'Draw a round loading indicator for downloads with an unknown total.',
    'Track an upload with a round progress indicator.',
  ],
  glowcard: [
    'Light up a card as the mouse moves over it.',
    'Add a glowing border and a spotlight that follows the cursor on hover.',
    'Highlight a tile with a soft neon glow.',
  ],
  impeccable: [
    'Audit an existing interface and find usability or accessibility problems.',
    'Ask for a design review and polish rough edges before release.',
    'Check if the screen is easy to read and use.',
    'Identify problems with the UI and decide what to improve first.',
  ],
  'ui-ux-pro-max': [
    'Choose UI and UX guidelines for forms, colours, spacing and typography.',
    'Design accessible keyboard controls and helpful validation for a wrong postcode.',
    'Make a form work in different languages and on touch screens.',
  ],
  'no-slop-ui': [
    'Clean up a busy admin dashboard and make frequent actions easy to reach.',
    'Improve dense tables, filters and navigation for everyday work.',
    'Make a data-heavy interface look less like a generic template.',
    'Organise a professional admin dashboard with clear table actions and filters.',
  ],
  'animated-tabs': [
    'Switch between panels with a sliding underline on the active tab.',
    'Animate the selected section in a horizontal tab bar.',
    'Navigate tabs with arrow keys without leaving the page.',
  ],
  pillbase: [
    'Fit navigation links into a compact pill-shaped dropdown menu.',
    'Put several sections behind a single rounded button.',
    'Open a small menu and jump to a section.',
  ],
  'interactive-hotspots-and-section-links': [
    'Click markers on an image to explain the parts of a product.',
    'Add clickable dots to a picture that jump to a matching section.',
    'Explore a diagram with interactive labels.',
  ],
  'back-to-top': [
    'Add a floating button that scrolls back to the start of a page.',
    'Jump to the top after reading a long article.',
  ],
  'pointer-touch-and-keyboard-rotation': [
    'Drag or swipe to rotate a 3D model and inspect a product from every side.',
    'Let people spin an object with the mouse, touch or arrow keys.',
  ],
  'static-fallback-and-motion-preferences': [
    'Turn off animations for people who prefer reduced motion.',
    'Show a still image if motion is distracting or the animation cannot run.',
    'Respect the device setting that prevents moving effects.',
  ],
  html: [
    'Describe the structure of a website with headings, links and sections.',
    'Give a web page structure with headings, links, forms and buttons.',
    'Use semantic markup and built-in browser validation.',
    'Connect input labels and form fields for screen readers.',
  ],
  css: [
    'Make a layout fit phones, tablets and desktops using a flexible grid.',
    'Style a web page with colours, fonts, spacing and media queries.',
    'Rearrange columns automatically on small screens.',
    'Apply colours and spacing to a page and its buttons.',
  ],
  reactjs: [
    'Build reusable UI components that update when the data changes.',
    'Keep a shopping cart total in sync with the selected quantity.',
    'Manage frontend state, props and hooks in React.',
    'Reuse React components across multiple screens.',
  ],
  vite: [
    'Run a frontend dev server with instant refresh when files change.',
    'Bundle a web app for production and fix asset paths under a subfolder.',
    'Preview a local website and build the files for hosting.',
  ],
  'tailwind-css': [
    'Style components using utility classes directly in your markup.',
    'Combine short class names for responsive spacing, colour and size.',
  ],
  streamlit: [
    'Turn a Python script or notebook into an interactive data dashboard.',
    'Build a quick web demo with filters, charts and a CSV download.',
  ],
  'emil-kowalskis-skills': [
    'Make UI animations and transitions feel smooth and natural.',
    'Choose easing, spring motion and timing for buttons, drawers and menus.',
    'Polish micro-interactions so opening and closing a panel feels right.',
  ],
  neuralbackground: [
    'Put moving particles and connecting lines behind the hero section.',
    'Add an animated network of dots to the background.',
    'Create a constellation effect on a landing page.',
    'Place a moving web of stars behind the page title.',
  ],
  magneticcursor: [
    'Make a button move towards the mouse as the cursor gets close.',
    'Add a magnetic pull effect to a hover interaction.',
    'Let a button follow the pointer slightly.',
  ],
  rainingletters: [
    'Animate letters falling into place to reveal a heading.',
    'Scramble and decode text with a digital rain effect.',
    'Show a title one character at a time.',
    'Create a Matrix-style falling character effect for a headline.',
  ],
  'lime-scanning-animation': [
    'Sweep a bright green line across a 3D model like a scanner.',
    'Reveal an object with a moving laser beam.',
  ],
  '3d-head-modeling': [
    'Sculpt a 3D head and check the proportions of a face from different angles.',
    'Shape a digital portrait in three dimensions.',
  ],
  spline: [
    'Design an interactive 3D scene visually and embed it on a website.',
    'Move a lamp and inspect its lighting without writing rendering code.',
  ],
  'threejs-and-react-three-fiber': [
    'Put an interactive 3D product viewer in React using WebGL.',
    'Build a scene with a camera, lighting, geometry and materials.',
    'Zoom in and change the angle of a 3D object in the browser.',
  ],
  'alternative-hero-concepts': [
    'Try different hero images at the top of a landing page.',
    'Compare opening banners and illustrations without changing the headline.',
  ],
  'multi-photo-face-reconstruction': [
    'Reconstruct a 3D face from several photographs taken at different angles.',
    'Check which viewpoints are missing before turning photos into a model.',
  ],
  'display-modes': [
    'Switch a 3D object between solid, wireframe and point cloud views.',
    'See the mesh, edges or dots that make up a model.',
  ],
  'illustrated-avatar': [
    'Draw a recognisable profile picture or mascot for a guide.',
    'Make a small character icon readable at different sizes.',
  ],
  'floating-avatar': [
    'Add a floating assistant that gently moves when the page is idle.',
    'Pause a bouncing mascot while someone is typing.',
  ],
  'scroll-to-dock': [
    'Make a floating control stick to the edge as you scroll down.',
    'Dock a guide, sticky toolbar or button within reach on a long page.',
  ],
  'magnetic-avatar-toggle': [
    'Turn a profile picture into a button for opening account settings.',
    'Open a menu from an avatar with a magnetic hover effect.',
  ],
  'mvc-architecture': [
    'Organise backend code into models, views and controllers.',
    'Separate business logic and stored data from what people see on screen.',
  ],
  'rest-apis': [
    'Design web API endpoints for creating, reading and editing resources.',
    'Connect a frontend to a backend using HTTP endpoints and JSON.',
    'Design URLs, methods and status codes for creating, reading and updating records.',
    'Build a predictable API to fetch a list of items.',
    'Define API endpoints and decide how the client should call them.',
  ],
  nodejs: [
    'Run JavaScript outside the browser on a backend server.',
    'Handle uploads and other requests without blocking the event loop.',
  ],
  fastify: [
    'Build a fast Node web API with schema validation for requests and responses.',
    'Define typed routes and check the shape of incoming JSON.',
  ],
  expressjs: [
    'Build a Node backend with routes and middleware.',
    'Handle web requests in order and send errors to one place.',
  ],
  fastapi: [
    'Build a Python backend API that checks the data it receives.',
    'Create a Python REST API with automatic documentation and input validation.',
    'Reject invalid booking requests before saving them in the database.',
  ],
  uvicorn: [
    'Run a FastAPI or async Python application with an ASGI server.',
    'Serve streaming Python responses or WebSocket connections.',
  ],
  'spring-boot': [
    'Build a Java backend with an embedded web server and automatic configuration.',
    'Set up a REST service in the Spring framework.',
  ],
  gunicorn: [
    'Run a Python web app in production with multiple worker processes.',
    'Serve Flask or Django through a WSGI server.',
  ],
  'better-auth': [
    'Add sign up, login, logout and session management to an app.',
    'Let people log in and stay signed in across pages.',
    'Set up authentication and account access.',
    'Add login to a website and keep users signed in.',
    'Connect a website login form to a sign-in service.',
  ],
  'spring-security': [
    'Protect Java routes with roles and permissions in Spring.',
    'Decide which signed-in users may open a restricted endpoint.',
  ],
  jwt: [
    'Verify a signed access token sent with an API request.',
    'Pass identity claims between services with a JSON Web Token.',
    'Check a bearer token for expiry and the intended audience.',
  ],
  sql: [
    'Write a query to join tables, filter rows and count totals.',
    'Fetch related records without counting the same order twice.',
    'Ask questions of relational data.',
    'Combine data from several database tables with joins.',
  ],
  postgresql: [
    'Store relational data safely with transactions and constraints in Postgres.',
    'Stop two people booking the last seat at the same time.',
    'Keep related tables consistent during simultaneous writes.',
    'Keep two customers from buying the same last item.',
  ],
  supabase: [
    'Add hosted Postgres, authentication and file storage to a web app.',
    'Use row level security so each user sees only their own data.',
    'Build a backend without managing database servers.',
    'Use a hosted database service with auth and row-level security (RLS).',
  ],
  mysql: [
    'Set up a relational database with indexes and linked tables.',
    'Find matching rows quickly as a table grows and check query plans.',
  ],
  mongodb: [
    'Store nested JSON-like documents in a flexible NoSQL database.',
    'Group related fields in a document and search a collection.',
  ],
  numpy: [
    'Do fast maths with arrays, matrices and vectors in Python.',
    'Calculate a whole column of numbers without a loop.',
  ],
  pandas: [
    'Clean a CSV or Excel spreadsheet and remove duplicate rows in Python.',
    'Group tables, combine columns and calculate totals in a data frame.',
    'Handle CSV files with missing values or repeated records.',
  ],
  jupyter: [
    'Run code one cell at a time in an interactive notebook.',
    'Combine charts, notes and Python analysis in one document.',
    'Write code in Python notebooks and run individual cells.',
  ],
  databricks: [
    'Build scheduled data pipelines in a shared cloud workspace.',
    'Collaborate on notebooks and analyse big data with a managed Spark platform.',
  ],
  pyspark: [
    'Use Python and Apache Spark to process large datasets across several machines.',
    'Distribute work when a file will not fit in memory.',
  ],
  'delta-tables': [
    'Track changes to tables over time and recover an earlier version.',
    'Use Delta Lake to keep a reliable history of updates to a dataset.',
  ],
  groq: [
    'Connect to a fast hosted language model through the Groq API.',
    'Compare cloud AI responses for a classification task.',
  ],
  'ai-sdk': [
    'Build a chat app using the Vercel AI SDK and switch model providers.',
    'Connect a streaming model response to a React interface.',
  ],
  langchain: [
    'Link a series of prompts, tools and document lookups into a chain.',
    'Create a multi-step workflow around a language model.',
  ],
  'whisper-speech-transcription': [
    'Turn a voice recording into written text or subtitles.',
    'Convert audio to a transcript and correct what the speaker said.',
    'Add speech to text for recorded conversations.',
  ],
  'llm-integration': [
    'Use a language model to summarize articles or rewrite short messages.',
    'Connect an app to a large language model through an API.',
    'Add an AI assistant that summarises text or drafts a reply.',
    'Build a chatbot feature into an existing product.',
    'Check AI responses for mistakes before showing them to a user.',
    'Add AI to an app for a particular task and handle unusable responses.',
  ],
  'streaming-ai': [
    'Show an AI answer word by word as soon as the model starts replying.',
    'Display partial responses like ChatGPT instead of waiting for the whole answer.',
    'Stream tokens to the screen and let the user cancel generation.',
    'Give AI replies a live typing effect by showing text as it arrives.',
    'Stream a chatbot message one word at a time.',
  ],
  'prompt-and-context-personalisation': [
    'Make an assistant remember a user’s preferences and tailor its replies.',
    'Add relevant personal context to the prompt without sending private details.',
    'Personalise replies with a small amount of relevant user history.',
  ],
  'structured-ai-workflows': [
    'Get a predictable JSON response from an AI model and validate its fields.',
    'Extract labelled data from free text using a schema.',
    'Validate AI output against an expected format.',
  ],
  'agentic-ai': [
    'Let an AI agent choose tools and carry out a task step by step.',
    'Give an assistant permission to take limited actions with approval.',
    'Choose what an autonomous agent can do without asking a human.',
  ],
  rag: [
    'Answer questions using internal documents, with links to the original files.',
    'Let a chatbot use my own data without having to train a model again.',
    'Let a chatbot answer questions using my own documents or PDF files.',
    'Search a knowledge base and cite sources to reduce made-up answers.',
    'Find relevant passages by meaning before sending them to a language model.',
    'Ground answers in company data with retrieval augmented generation.',
    'Let users chat with their own PDFs and other documents.',
    'Reduce AI hallucinations by grounding replies in your own data.',
    'Find related search results by meaning using semantic search.',
    'Search uploaded documents and notes for passages related to a question.',
    'Reduce incorrect AI answers by checking the original documents.',
    'Look up passages with similar meaning to a piece of text.',
  ],
  opencv: [
    'Detect shapes and edges in photos or video using computer vision.',
    'Process an image with filters and find objects in a picture.',
  ],
  'scikit-learn': [
    'Train a machine learning classifier on tabular data in Python.',
    'Split examples into training and test sets and check accuracy on unseen data.',
    'Compare machine learning algorithms for classification and prediction.',
  ],
  pytorch: [
    'Train a deep learning neural network with tensors and gradients.',
    'Write a custom training loop and adjust model weights.',
  ],
  tensorflow: [
    'Build and train a neural network with Keras to make predictions.',
    'Teach a model to forecast a value using examples.',
  ],
  mlflow: [
    'Track model training experiments, metrics and parameters.',
    'Compare different runs to find which model performed best.',
  ],
  dvc: [
    'Version large datasets and model files alongside Git.',
    'Reproduce a training run with the same input data.',
  ],
  kserve: [
    'Serve a trained model as an inference endpoint on Kubernetes.',
    'Scale a prediction service using containers.',
  ],
  'model-deployment-and-monitoring': [
    'Check if a model is still accurate as the data changes.',
    'Deploy a machine learning model and monitor prediction quality over time.',
    'Detect data drift and changes in production model accuracy.',
  ],
  'aws-sagemaker': [
    'Train and host a model on Amazon’s managed machine learning platform.',
    'Run cloud training jobs and prediction endpoints on AWS.',
  ],
  'anthropic-skills': [
    'Give Claude reusable instructions for a recurring task.',
    'Package an AI assistant workflow as a SKILL.md file.',
    'Create a custom skill for Claude using reusable instructions.',
  ],
  pstack: [
    'Set up a coding workflow for debugging, planning changes and reviewing code with AI.',
    'Give a coding agent a repeatable process for fixing bugs.',
  ],
  ecc: [
    'Set up a software factory with reusable AI agent rules, hooks and checks.',
    'Standardise coding workflows with Everything Claude Code.',
  ],
  agile: [
    'Build in small steps and adapt the plan using feedback.',
    'Deliver regular improvements instead of waiting for a big release.',
    'Use iterative development to adjust priorities as you learn.',
  ],
  scrum: [
    'Plan a sprint, prioritise a backlog and run a daily standup.',
    'Coordinate a team with short delivery cycles and retrospectives.',
  ],
  waterfall: [
    'Follow fixed development phases from requirements to delivery.',
    'Finish each stage of a project before the next one starts.',
  ],
  python: [
    'Write a small script to automate repetitive tasks and check files.',
    'Process data and spreadsheet rows in a beginner-friendly language.',
  ],
  java: [
    'Build a typed object-oriented app using classes on the JVM.',
    'Model business rules and services with Java objects.',
  ],
  c: [
    'Work with pointers, bytes and memory on a device.',
    'Write low-level systems code for embedded hardware in C.',
  ],
  'cplusplus-programming': [
    'Build high performance native code with C++ and manage memory ownership.',
    'Use RAII and standard containers for systems programming.',
  ],
  javascript: [
    'Add click handlers, interactive behaviour and asynchronous data fetching to a website.',
    'Respond to browser events with JS.',
  ],
  typescript: [
    'Catch type errors before running JavaScript.',
    'Define interfaces and check object properties while coding in TS.',
  ],
  git: [
    'Track code changes locally with commits and branches.',
    'Compare versions and undo changes using version control.',
  ],
  github: [
    'Ask for a pull request review and discuss the changes on GitHub.',
    'Host a Git repository online and review a pull request.',
    'Collaborate on code, discuss changes and merge branches with teammates.',
  ],
  bun: [
    'Install dependencies and run JavaScript or TypeScript with one toolkit.',
    'Use a package manager, runtime and test runner together.',
  ],
  'vs-code': [
    'Edit code, use extensions and debug in Visual Studio Code.',
    'Set breakpoints and run a terminal in the same editor.',
  ],
  'intellij-idea': [
    'Debug and refactor Java projects in a JetBrains IDE.',
    'Navigate classes and rename symbols safely across a codebase.',
    'Use a dedicated Java editor with a built-in debugger.',
  ],
  'unit-testing': [
    'Test a single function or business rule in isolation.',
    'Write small automated tests for boundary values and edge cases.',
  ],
  'integration-testing': [
    'Test whether an API, database and other components work together.',
    'Catch errors where two parts of a system connect.',
    'Verify that the backend and database work together correctly.',
  ],
  playwright: [
    'Automate a real browser to test clicks, forms and navigation end to end.',
    'Write an E2E test that repeats a user journey across different browsers.',
    'Test a complete app in the browser before launch.',
  ],
  docker: [
    'Containerize a program and package the libraries it needs.',
    'Package an app and all its dependencies inside a container.',
    'Fix works on my machine problems by running the same environment everywhere.',
    'Build a portable image with a Dockerfile.',
    'Use Docker for containerisation and consistent runtimes.',
  ],
  kubernetes: [
    'Orchestrate containers, restart failed services and roll out updates.',
    'Manage pods and scale replicas automatically in a cluster.',
  ],
  cicd: [
    'Set up continuous integration so every code change runs automated tests.',
    'Run tests and deploy automatically whenever code changes.',
    'Set up a continuous integration and delivery pipeline for releases.',
    'Automate testing and deployment after changes to a repository.',
  ],
  'github-actions': [
    'Trigger a workflow on every push to main or pull request on GitHub.',
    'Run automated builds, tests and deployments from a YAML file.',
  ],
  'aws-ec2': [
    'Rent a virtual machine on AWS and control its operating system.',
    'Host an app on a cloud server you manage yourself.',
    'Host a website or backend on AWS using a virtual server.',
  ],
  'aws-s3': [
    'Store uploaded files, photos and videos in a cloud bucket.',
    'Share private objects through temporary signed download links.',
  ],
  vpc: [
    'Create a private cloud network with isolated subnets.',
    'Restrict traffic between servers and a database on AWS.',
  ],
  'load-balancers': [
    'Split incoming traffic across multiple servers evenly.',
    'Send users to healthy servers when an instance goes down.',
  ],
  nginx: [
    'Set up a reverse proxy to route requests to different services.',
    'Serve static files and forward API traffic from one domain.',
  ],
  netlify: [
    'Publish a static website or React frontend from a Git repository.',
    'Automatically deploy the site when I push to main and preview pull requests.',
    'Publish a frontend app so anyone can visit its public address.',
  ],
  render: [
    'Host a backend API or background worker in the cloud.',
    'Deploy a web service from a Git repository without managing a server.',
    'Deploy an app with a backend on a managed server.',
  ],
}
