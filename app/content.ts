export const links = {
  email: 'singhpratham586@gmail.com',
  github: 'https://github.com/singhpratham586',
  linkedin: 'https://www.linkedin.com/in/pratham-singh-bisht-67b25b287/',
  resume: '/Pratham-Singh-Bisht-Resume.pdf',
}
export const chapters = [
  { id: 'home', name: 'Home', title: 'The Beginning', art: 1 },
  { id: 'about', name: 'About', title: 'The Journey', art: 6 },
  { id: 'skills', name: 'Skills', title: 'The Art of Mastery', art: 4 },
  { id: 'projects', name: 'Projects', title: 'The Forge', art: 5 },
  { id: 'experience', name: 'Experience', title: 'The Path', art: 3 },
  { id: 'achievements', name: 'Achievements', title: 'Achievements & Certifications', art: 2 },
  { id: 'contact', name: 'Contact', title: 'The Final Destination', art: 7 },
]
export const skills = [
  {
    name: 'Programming Languages',
    items: 'C++ · Python · TypeScript · JavaScript · SQL · Java',
    detail:
      'I wrote TradeVector’s matching engine in C++20 and used Python to handle risk checks and settlement.',
  },
  {
    name: 'AI & Machine Learning',
    items: 'Gemini API · Structured output validation · AI integration',
    detail:
      'In RevivePay, Gemini recommends a retry strategy. The application validates the JSON and applies its own rules before any payment can proceed.',
  },
  {
    name: 'Backend Engineering',
    items: 'FastAPI · NestJS · Node.js · REST APIs · WebSockets · BullMQ',
    detail:
      'I use WebSockets for simulated quotes and queued jobs for asynchronous payment retries. I test services with pytest and Jest.',
  },
  {
    name: 'Frontend Development',
    items: 'React · Next.js · HTML · CSS · Vite · Apache ECharts',
    detail:
      'Meridian runs Python in the browser with Pyodide and WebAssembly. Web Workers handle spreadsheet parsing and calculations away from the interface.',
  },
  {
    name: 'Databases',
    items: 'PostgreSQL · SQLite · Prisma ORM · Redis · Transactions',
    detail:
      'TradeVector settles trades in SQLite transactions. RevivePay uses PostgreSQL for payment records and Redis for queued work.',
  },
  {
    name: 'Cloud & Developer Tools',
    items: 'Git · GitHub Actions · Docker · CMake · Railway · Vercel',
    detail:
      'TradeVector’s CI pipeline runs native tests, Python tests, production builds and browser checks. My testing tools include Playwright and AddressSanitizer.',
  },
]
export const projects = [
  {
    name: 'TradeVector',
    type: 'Trading research & paper trading',
    date: 'Dec 2026',
    summary:
      'Test strategies on US and Indian market history, then practice order execution with simulated quotes.',
    alt: 'TradeVector paper terminal with a market watchlist, candlestick chart and order book',
    repo: links.github + '/tradevector',
    demo: null,
    stack: [
      'C++20',
      'Python',
      'FastAPI',
      'Next.js',
      'React',
      'TypeScript',
      'SQLite',
      'WebSockets',
      'Docker',
      'GitHub Actions',
      'Railway',
    ],
    problem:
      'A historical backtest shows how a strategy might have performed. To practice execution, traders also need to see what happens when an order waits in a queue or only part of it can be filled.',
    architecture:
      'The Next.js terminal connects to FastAPI for market history and simulated orders. A C++20 engine matches orders by price and time. Python checks risk and settles fills in SQLite transactions.',
    flow: [
      ['Paper order', 'Next.js'],
      ['Risk checks', 'FastAPI'],
      ['Matching', 'C++20'],
      ['Settlement', 'SQLite'],
    ],
    features: [
      'Interactive charts, portfolio analytics and 11 backtesting strategies.',
      'Simulated quotes over WebSockets, order books and partial fills.',
      'GitHub Actions runs native checks, 32 Python tests, production builds and browser checks.',
    ],
    challenge:
      'A partial fill must update both cash and holdings without processing the same order twice. I combined duplicate-order checks with transactional settlement and kept the Railway deployment private.',
  },
  {
    name: 'Meridian Finance',
    type: 'Financial analytics',
    date: 'Dec 2026',
    summary:
      'Turn CSV and Excel ledgers into interactive dashboards while keeping the underlying records in the browser.',
    alt: "Meridian's demonstration dashboard with a globe, revenue trends and cash flow",
    repo: links.github + '/meridian-finance',
    demo: 'https://meridian-finance-umber.vercel.app/',
    stack: [
      'TypeScript',
      'React',
      'Python',
      'Vite',
      'WebAssembly',
      'Pyodide',
      'Web Workers',
      'Apache ECharts',
      'SheetJS',
      'Vercel',
    ],
    problem:
      'A spreadsheet can hold thousands of transactions. Tracing a change in revenue back to individual rows takes time, and financial records can be sensitive.',
    architecture:
      'SheetJS reads spreadsheets in a worker. Another worker runs Python through Pyodide and WebAssembly to calculate financial metrics. React and Apache ECharts render the results in the same browser.',
    flow: [
      ['CSV or Excel', 'Local file'],
      ['Parse & check', 'SheetJS'],
      ['Calculate', 'Pyodide'],
      ['Visualize', 'ECharts'],
    ],
    features: [
      'Spreadsheet validation for up to 50,000 rows.',
      'Configurable revenue, expense, cash flow and forecast views with drilldowns to source records.',
      'Exports to CSV, Excel and PowerPoint.',
    ],
    challenge:
      'Parsing a large ledger and running Python can interrupt interaction. I moved that work off the main thread so the dashboard can stay responsive and the imported data can stay local.',
  },
  {
    name: 'RevivePay',
    type: 'AI-assisted payment recovery',
    date: 'Sep 2026',
    summary:
      'Coordinate failed payment retries with an eight-stage workflow and a traceable record of each decision.',
    alt: 'RevivePay simulator showing a recovery pipeline and sample payment metrics',
    repo: links.github + '/Revive_pay',
    demo: 'https://revive-pay-beta.vercel.app/',
    stack: [
      'TypeScript',
      'NestJS',
      'Node.js',
      'PostgreSQL',
      'Prisma',
      'Redis',
      'BullMQ',
      'Gemini API',
      'JWT',
      'RBAC',
      'Jest',
    ],
    problem:
      'Retrying a failed recurring payment can trigger duplicate charges if the same event arrives more than once. Each retry also needs a clear authorization decision.',
    architecture:
      'NestJS verifies incoming webhooks and tracks transaction state in PostgreSQL through Prisma. Redis and BullMQ schedule asynchronous work. Gemini 2.5 Flash proposes a strategy while deterministic rules control execution.',
    flow: [
      ['Webhook', 'HMAC'],
      ['Recovery job', 'BullMQ'],
      ['Risk checks', 'NestJS'],
      ['Audit log', 'PostgreSQL'],
    ],
    features: [
      'An eight-stage transaction state machine and asynchronous retry jobs.',
      'Validated AI recommendations with deterministic fallbacks.',
      'HMAC verification and SHA-256 hash chains for traceable audit records.',
    ],
    challenge:
      'An AI recommendation must never authorize a debit. I separated recommendations from execution, validated the model’s JSON output and made payment execution idempotent.',
  },
]
