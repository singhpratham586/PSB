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
    items: 'Isolation Forest · scikit-learn · Gemini API',
    detail:
      'I use Isolation Forest to flag unusual transfers in FraudAtlas. In RevivePay, Gemini suggests a retry strategy and a separate policy service checks eligibility.',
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
    name: 'QuantLab',
    type: 'Quantitative research',
    date: 'Dec 2026',
    summary:
      'Backtest a trading rule on daily prices, inspect each simulated trade and see how much fees and slippage change the result.',
    image: 'quantlab',
    alt: 'QuantLab showing simulated portfolio equity against a benchmark, a risk summary and recent backtests',
    repo: links.github + '/QuantLab',
    demo: 'https://quantlab-lovat.vercel.app/',
    demoNote: 'Built-in prices are synthetic. The terminal simulates trades and never places real orders.',
    stack: ['TypeScript', 'Next.js', 'React', 'Web Workers', 'SVG', 'Local Storage', 'Playwright'],
    problem:
      'A backtest can look profitable because it assumes a trader could buy at a price they only knew after the market closed. Even a small difference between the expected price and the actual fill can change the result.',
    architecture:
      'The browser reads daily prices from a CSV or generates a sample series. A Web Worker runs the strategy and updates cash and holdings after each fill. The charts, order log and downloadable report all use the same result.',
    flow: [
      ['Daily prices', 'CSV or sample'],
      ['Signal', 'Market close'],
      ['Fill', 'Later open'],
      ['Results', 'Charts & JSON'],
    ],
    features: [
      'Compare nine strategy presets and test how changes to their settings affect results.',
      'Trace each order from the signal date to the fill price, including spread, slippage and commission.',
      'Export the prices, settings and trade log as JSON to reproduce a run. Imported prices stay in the browser.',
    ],
    challenge:
      'I separated signal time from execution time so a rule that uses today’s closing price can trade no earlier than the next open. I applied the same delay and costs to the buy-and-hold benchmark so the comparison stays fair.',
  },
  {
    name: 'RevivePay',
    type: 'Payment recovery',
    date: 'Sep – Dec 2026',
    summary:
      'Simulate a failed subscription payment and follow each retry decision from the first alert to recovery.',
    image: '3',
    alt: 'RevivePay recovery dashboard with revenue trends, recent cases and failure reasons',
    repo: links.github + '/Revive_pay',
    demo: 'https://revive-pay-beta.vercel.app/',
    demoNote: 'The simulator uses sample payments. No money moves.',
    stack: [
      'React',
      'TypeScript',
      'Recharts',
      'NestJS',
      'Prisma',
      'PostgreSQL',
      'Redis',
      'BullMQ',
      'Gemini API',
      'Jest',
    ],
    problem:
      'A bank outage and an expired card can both cause a payment to fail. Retrying may help after an outage, but an expired card needs attention from the customer. Operators need to see which action the system chose and why.',
    architecture:
      'NestJS verifies signed payment events and records each case in PostgreSQL. Gemini can suggest a recovery strategy. The policy service checks the mandate, amount, opt-outs and retry limits before BullMQ schedules any work.',
    flow: [
      ['Failure event', 'Webhook'],
      ['Policy checks', 'NestJS'],
      ['Retry timer', 'BullMQ'],
      ['Audit trail', 'PostgreSQL'],
    ],
    features: [
      'A dashboard showing revenue recovered, revenue at risk and the most common failure reasons.',
      'Single and batch simulations with an eight-stage timeline for each payment.',
      'Automatic retries only when both the organization and the payment provider are in sandbox mode.',
    ],
    challenge:
      'A customer can opt out while a retry is waiting in the queue. I recheck eligibility when the timer fires and reuse the same idempotency key if a worker repeats an attempt. That protects against both stale approvals and duplicate charges.',
  },
  {
    name: 'FraudAtlas',
    type: 'Transaction risk analysis',
    date: 'Oct – Dec 2026',
    summary:
      'Investigate suspicious UPI transfers, trace shared recipients and see why a payment was flagged.',
    image: '4',
    alt: 'FraudAtlas landing page with payment routes across a blue globe',
    detailImage: 'fraudatlas-network',
    detailAlt:
      'FraudAtlas network linking senders to a shared recipient with the selected account’s risk signals',
    repo: links.github + '/FraudAtlas',
    demo: 'https://fraudatlas.vercel.app/',
    demoNote: 'Choose “Explore dashboard” for guest access to 5,000 synthetic payments.',
    stack: [
      'React',
      'TypeScript',
      'Recharts',
      'FastAPI',
      'Python',
      'pandas',
      'scikit-learn',
      'SQLAlchemy',
      'PostgreSQL',
    ],
    problem:
      'A payment can look ordinary in isolation. A burst of transfers to the same recipient tells a different story. Analysts need to see those connections and understand which signals triggered an alert.',
    architecture:
      'FastAPI validates transaction data. Python combines amount outliers, Isolation Forest scores and changes in transfer frequency into a risk score. The React dashboard shows each method’s contribution alongside the payment network.',
    flow: [
      ['Payments', 'Synthetic data'],
      ['Validation', 'FastAPI'],
      ['Risk score', 'Python'],
      ['Review', 'React'],
    ],
    features: [
      'An interactive network for tracing payments between senders and recipients.',
      'A detection lab for comparing false positives and missed cases against synthetic labels.',
      'A private review history for signed-in analysts, including the reasons behind their decisions.',
    ],
    challenge:
      'Changing an alert threshold can flood the review queue. I used the same scoring engine for the ledger, uploaded files and what-if scenarios, then kept experimental results separate so analysts can compare thresholds without changing open cases.',
  },
  {
    name: 'PixelForge Studio',
    type: 'Browser development tools',
    date: 'Dec 2026',
    summary:
      'Build a small website, preview it at three screen sizes and write its README in the same workspace.',
    image: '5',
    alt: 'PixelForge Studio’s retro purple workspace entrance with a pixel cat and green crescent moon',
    repo: links.github + '/pixelforge-studio',
    demo: 'https://pixelforge-studio-ruddy.vercel.app/',
    demoNote: 'The studio requires email verification before you can open the editor.',
    stack: ['JavaScript', 'HTML', 'CSS', 'Monaco Editor', 'Supabase Auth', 'PostgreSQL'],
    problem:
      'A quick front-end experiment often involves setting up a project, switching between an editor and a browser, then finding a way to share the result. I wanted to do all three in one tab.',
    architecture:
      'A JavaScript workspace manages HTML, CSS and JavaScript files and updates a live preview. The browser saves drafts locally. Supabase handles sign-in and stores cloud projects in PostgreSQL with row-level access policies.',
    flow: [
      ['Edit files', 'Monaco'],
      ['Combine', 'JavaScript'],
      ['Preview', 'Browser'],
      ['Export', 'HTML or ZIP'],
    ],
    features: [
      'Starter templates and live previews for desktop, tablet and phone layouts.',
      'A Markdown editor with a side-by-side README preview.',
      'ZIP import and export, plus a standalone HTML download for sharing a prototype.',
    ],
    challenge:
      'A failed editor download could leave someone staring at a blank workspace. I added a plain text editor as a fallback for Monaco and kept local autosave independent of cloud storage.',
  },
  {
    name: 'InvoNest',
    type: 'Accounts receivable',
    date: 'Oct 2026',
    summary:
      'Find invoices likely to be paid late, schedule reminders and see how delays affect cash flow.',
    image: '6',
    alt: 'InvoNest homepage with collection statistics and a payment reminder preview',
    detailImage: 'invonest-overview',
    detailAlt:
      'InvoNest dashboard showing outstanding invoices, recovery rate, balances at risk and cash runway',
    repo: links.github + '/Invonest',
    demo: 'https://invonest-frontend.vercel.app/',
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'NestJS',
      'Prisma',
      'PostgreSQL',
      'BullMQ',
      'Redis',
      'Gemini API',
    ],
    problem:
      'An invoice due on Friday may arrive weeks later. Finance teams need to know which customers tend to pay late, who needs a reminder and how much cash will be available in the meantime.',
    architecture:
      'A Next.js dashboard connects to a NestJS API. The API imports invoices, stores ledger entries in PostgreSQL through Prisma and uses payment history to estimate delays. Background jobs handle scheduled follow-ups.',
    flow: [
      ['Invoices', 'PDF or sync'],
      ['Ledger', 'PostgreSQL'],
      ['Delay risk', 'NestJS'],
      ['Follow-up', 'Reminders'],
    ],
    features: [
      'PDF invoice extraction and accounting integrations including QuickBooks and Xero.',
      'Customer payment histories, late-payment risk estimates and cash runway forecasts.',
      'Scheduled email and WhatsApp reminders with payment links.',
    ],
    challenge:
      'A cash-flow answer needs to agree with the figures on the dashboard. I calculate the report from the ledger first, then give Gemini those figures to explain when a user asks a question.',
  },
  {
    name: 'TradeVector',
    image: '1',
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
    image: '2',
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
]
