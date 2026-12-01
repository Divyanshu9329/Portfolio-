export const profile = {
  name: 'Divyanshu Pandey',
  email: 'divyanshupandey9329@gmail.com',
  github: 'https://github.com/Divyanshu9329',
  linkedin: 'https://www.linkedin.com/in/divyanshu-pandey-b51556286/',
  resume: '/assets/Divyanshu-Pandey-Resume.pdf',
};

export const projects = [
  {
    slug: 'flowstateos',
    name: 'FlowStateOS',
    category: 'Developer tools · Real-time collaboration',
    status: 'Personal project · Nov 2025',
    headline: 'A shared space for the work around code.',
    summary: 'A browser workspace that brings code editing, notes, and tasks together, with live collaboration over WebSockets.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'WebSockets', 'JWT'],
    panes: ['Workspace', 'Editor', 'Notes', 'Tasks'],
    preview: ['Project workspace', 'Shared editor', 'Review session notes', 'Plan the next task'],
    system: [
      ['React workspace', 'Editing, notes, and tasks in the browser.'],
      ['WebSockets + Express', 'Live updates travel over WebSockets. Express handles workspace and session requests.'],
      ['MongoDB', 'Stores workspace data and sessions between visits.'],
    ],
    story: [
      ['The problem', 'A collaborative coding session often spans an editor, a notes app, and a task list. I wanted teammates to have those tools together so decisions and next steps stay close to the code.'],
      ['What I built', 'I built the browser workspace and its modular editing, notes, and task features. I implemented WebSocket-based collaboration with state synchronization and conflict handling, plus JWT authentication and protected routes.'],
      ['How it fits together', 'The React client uses Express APIs for workspace and session operations. MongoDB stores sessions and persistent workspace data. WebSockets carry live updates between connected collaborators.'],
      ['Engineering trade-off', 'A live edit and a durable workspace record have different requirements. I handled live synchronization separately from persistence so the backend could keep workspace data available across sessions.'],
      ['What I’d explore next', 'I’d test reconnection and concurrent edits under realistic network conditions, then evaluate version history and sandboxed code execution as separate additions.'],
    ],
  },
  {
    slug: 'quickai',
    name: 'QuickAI',
    category: 'Applied AI · Full-stack SaaS project',
    status: 'Public repository · Sep 2025',
    headline: 'Several AI tools. One workspace.',
    summary: 'A web app for writing, generating and editing images, and reviewing résumés, with a shared authenticated workspace.',
    stack: ['React', 'Tailwind CSS', 'Express', 'PostgreSQL', 'Clerk', 'Framer Motion'],
    repo: 'https://github.com/Divyanshu9329/QuickAI',
    panes: ['AI Tools', 'Write', 'Images', 'Review'],
    preview: ['Tools workspace', 'Draft an article', 'Generate or edit an image', 'Review a résumé'],
    system: [
      ['React + Clerk', 'The workspace groups the tools behind a shared sign-in.'],
      ['Express', 'Validates tool requests and handles provider errors.'],
      ['AI APIs + PostgreSQL', 'External services perform the AI work. PostgreSQL holds application data.'],
    ],
    story: [
      ['The problem', 'Writing, image cleanup, and résumé feedback often live in separate tools. QuickAI puts those workflows behind a shared interface and sign-in.'],
      ['What I built', 'I developed the React frontend and Express APIs, integrated third-party AI services, and added validation, error handling, and rate controls. The tools cover article writing, image generation, background and object removal, and résumé review.'],
      ['How it fits together', 'The repository separates Client and Server. React and Tailwind handle the interface, Clerk provides authentication, and Express coordinates tool requests with external AI services and PostgreSQL-backed data.'],
      ['Engineering trade-off', 'Each provider has its own inputs and failure modes. Server-side validation and request handling give the frontend a consistent place to send requests and surface errors.'],
      ['What I’d explore next', 'I’d add latency and failure tracking by tool, then use that data to decide which requests benefit from asynchronous processing.'],
    ],
  },
  {
    slug: 'imarble',
    name: 'iMarble',
    category: 'Enterprise software · Internship contribution',
    status: 'Team project · Sep 2025–Jan 2026',
    headline: 'Software for the day-to-day work of a marble business.',
    summary: 'ERP modules for inventory, payroll, GST billing, and stock ledgers, developed with the team at TechCoupling Solution LLP.',
    stack: ['React', 'Node.js', 'Express', 'MySQL', 'REST APIs', 'JWT'],
    panes: ['Operations', 'Inventory', 'Billing', 'Payroll'],
    preview: ['Operations overview', 'Inventory and stock ledger', 'GST billing', 'Payroll administration'],
    system: [
      ['React dashboards', 'Staff work across inventory, billing, and payroll views.'],
      ['Express + JWT', 'REST endpoints apply role-based access to administrative workflows.'],
      ['MySQL', 'Persists the business records behind the dashboards.'],
    ],
    story: [
      ['The problem', 'Marble businesses need related stock, billing, and employee records to stay consistent as different people work across operational and administrative workflows.'],
      ['My contribution', 'As a MERN Stack Intern, I contributed to inventory, payroll, GST billing, and stock ledger modules. I developed and documented REST APIs, worked on SQL queries and indexes, and helped debug production issues and release features with the team.'],
      ['How it fits together', 'React dashboards use Express REST endpoints backed by MySQL. I designed JWT-based role controls to govern access to administrative workflows.'],
      ['Engineering trade-off', 'A change to a business workflow can affect database records and the people authorized to use them. I learned to trace changes across the interface, API, and database before shipping fixes.'],
    ],
  },
];

export const capabilities = [
  ['Languages', 'JavaScript, C/C++, SQL'],
  ['Interfaces', 'React, HTML, CSS, Tailwind CSS'],
  ['Services', 'Node.js, Express, REST APIs, WebSockets, JWT'],
  ['Data', 'MySQL, MongoDB, PostgreSQL'],
  ['Tools', 'Git, GitHub, Postman, VS Code'],
  ['Fundamentals', 'Data structures, algorithms, OOP, DBMS, operating systems, networks'],
];
