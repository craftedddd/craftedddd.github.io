// All people, companies and numbers here are fictional (portfolio demo).

export const TODAY = '2026-02-24'

export const WORKSPACE = { name: 'Arunika Studio', domain: 'arunika.planly.app', logo: '/brand/arunika.svg' }

export const PEOPLE = {
  raka: { name: 'Raka Pratama', role: 'Project Lead', email: 'raka@arunika.studio' },
  sarah: { name: 'Sarah Lim', role: 'UI & UX Designer', email: 'sarah@arunika.studio' },
  david: { name: 'David Hong', role: 'UI & UX Designer', email: 'david@arunika.studio' },
  aisha: { name: 'Aisha Rahman', role: 'Frontend Developer', email: 'aisha@arunika.studio' },
  kevinh: { name: 'Kevin Hartono', role: 'Frontend Developer', email: 'kevin.h@arunika.studio' },
  mei: { name: 'Mei Tan', role: 'Backend Developer', email: 'mei@arunika.studio' },
  kevinl: { name: 'Kevin Liam', role: 'Backend Developer', email: 'kevin.l@arunika.studio' },
  nina: { name: 'Nina Putri', role: 'UI & UX Designer', email: 'nina@arunika.studio' },
  daniel: { name: 'Daniel Ward', role: 'Frontend Developer', email: 'daniel@arunika.studio' },
  james: { name: 'James Carter', role: 'Backend Developer', email: 'james@arunika.studio' },
  rizky: { name: 'Rizky Akbar', role: 'Backend Developer', email: 'rizky@arunika.studio' },
}
export const ME = 'raka'
export const avatarOf = (id) => (PEOPLE[id] && !PEOPLE[id].initials ? `/avatars/${id}.jpg` : null)

export const TEAMS = ['UI & UX Designer', 'Frontend Developer', 'Backend Developer']
export const TEAM_MEMBERS = {
  'UI & UX Designer': ['sarah', 'david', 'nina'],
  'Frontend Developer': ['aisha', 'kevinh', 'daniel'],
  'Backend Developer': ['mei', 'kevinl', 'james', 'rizky'],
}

export const PROJECTS = [
  { id: 'harbor', name: 'Harbor Coffee', code: 'HBC', logo: '/brand/harbor.svg', color: '#2563EB', tint: '#DBEAFE', desc: 'Ordering website and loyalty dashboard for a specialty coffee chain', members: 20, start: '2026-01-01', end: '2026-03-10',
    base: { 'UI & UX Designer': [5, 54, 21, 42], 'Frontend Developer': [22, 39, 22, 58], 'Backend Developer': [24, 62, 15, 72] },
    hours: { 'UI & UX Designer': 210, 'Frontend Developer': 320, 'Backend Developer': 290 } },
  { id: 'kinetic', name: 'Kinetic Gym', code: 'KNG', logo: '/brand/kinetic.svg', color: '#EA580C', tint: '#FFEDD5', desc: 'Member app with class booking and trainer schedules', members: 14, start: '2026-02-20', end: '2026-04-05',
    base: { 'UI & UX Designer': [12, 18, 6, 20], 'Frontend Developer': [16, 22, 8, 14], 'Backend Developer': [10, 15, 5, 12] },
    hours: { 'UI & UX Designer': 140, 'Frontend Developer': 230, 'Backend Developer': 180 } },
  { id: 'verde', name: 'Verde Florist', code: 'VRD', logo: '/brand/verde.svg', color: '#DC2626', tint: '#FEE2E2', desc: 'Storefront for same-day flower delivery', members: 12, start: '2026-01-20', end: '2026-05-10',
    base: { 'UI & UX Designer': [8, 14, 9, 30], 'Frontend Developer': [11, 20, 7, 25], 'Backend Developer': [9, 12, 4, 21] },
    hours: { 'UI & UX Designer': 120, 'Frontend Developer': 260, 'Backend Developer': 150 } },
  { id: 'orbit', name: 'Orbit Logistics', code: 'ORB', logo: '/brand/orbit.svg', color: '#16A34A', tint: '#DCFCE7', desc: 'Shipment tracking portal for business customers', members: 18, start: '2026-04-15', end: '2026-06-20',
    base: { 'UI & UX Designer': [20, 6, 2, 4], 'Frontend Developer': [24, 4, 1, 2], 'Backend Developer': [28, 8, 2, 3] },
    hours: { 'UI & UX Designer': 90, 'Frontend Developer': 110, 'Backend Developer': 160 } },
  { id: 'maple', name: 'Maple Dental', code: 'MPD', logo: '/brand/maple.svg', color: '#71717A', tint: '#F4F4F5', desc: 'Patient booking with automatic reminders', members: 9, start: '2026-02-25', end: '2026-05-20',
    base: { 'UI & UX Designer': [14, 9, 3, 6], 'Frontend Developer': [18, 7, 2, 4], 'Backend Developer': [12, 6, 2, 5] },
    hours: { 'UI & UX Designer': 100, 'Frontend Developer': 140, 'Backend Developer': 120 } },
]

let n = 0
const T = (project, team, title, assignees, status, priority, start, due, hours, extra = {}) => ({
  id: 't' + ++n, project, team, title, assignees, status, priority, start, due, hours,
  notes: '', files: [], updated: '3h ago', log: [], ...extra,
})

export const TASKS = [
  T('harbor', 'UI & UX Designer', 'Design Homepage Wireframe', ['sarah', 'raka'], 'progress', 'high', '2026-01-06', '2026-02-24', 8, { notes: 'Low fidelity first. Hero, menu highlights and the store finder need to fit above the fold on desktop.' }),
  T('harbor', 'UI & UX Designer', 'Create Dashboard UI Components', ['sarah', 'raka'], 'todo', 'medium', '2026-01-14', '2026-02-26', 14, {
    notes: 'Component specs are drafted and waiting for review before handoff. The dev team expects them by end of day.',
    files: ['dashboard_components_v2.pdf'],
    log: [
      { who: 'sarah', title: 'Created by Sarah Lim', text: 'Task was created to build the core UI components for the Harbor Coffee dashboard.', when: 'Feb 12, 2026' },
      { who: 'sarah', title: 'Assigned to Sarah Lim', text: 'Sarah was assigned as the task owner to design and document the components.', when: '2h ago' },
      { who: 'raka', title: 'Due date updated to Feb 26, 2026', text: 'Deadline was adjusted to provide additional time for a thorough review.', when: '3h ago' },
    ] }),
  T('harbor', 'UI & UX Designer', 'Prototype for Onboarding Flow', ['david', 'raka', 'sarah'], 'progress', 'low', '2026-02-02', '2026-02-28', 12),
  T('harbor', 'UI & UX Designer', 'Final Handoff for User Profile Page', ['david'], 'progress', 'high', '2026-02-02', '2026-03-12', 4),
  T('harbor', 'UI & UX Designer', 'Implement Dashboard Analytics Widgets', ['david', 'sarah'], 'todo', 'medium', '2026-03-02', '2026-05-30', 8),
  T('harbor', 'UI & UX Designer', 'Design System Button Variants', ['sarah'], 'progress', 'high', '2026-06-01', '2026-06-20', 2),
  T('harbor', 'Frontend Developer', 'Implement Homepage Layout', ['aisha', 'raka', 'kevinh'], 'review', 'high', '2026-01-20', '2026-02-24', 8),
  T('harbor', 'Frontend Developer', 'Build Dashboard Navigation', ['aisha'], 'done', 'high', '2026-01-14', '2026-02-10', 10),
  T('harbor', 'Frontend Developer', 'Integrate Login Authentication API', ['kevinh', 'aisha'], 'review', 'low', '2026-02-05', '2026-04-10', 12),
  T('harbor', 'Frontend Developer', 'Fix Responsive Issues on Mobile', ['kevinh'], 'done', 'low', '2026-04-20', '2026-06-15', 4),
  T('harbor', 'Backend Developer', 'Set Up Order Database Schema', ['mei', 'kevinl'], 'done', 'medium', '2026-01-08', '2026-02-05', 16),
  T('harbor', 'Backend Developer', 'Build Loyalty Points API', ['kevinl', 'raka'], 'progress', 'high', '2026-02-09', '2026-03-20', 20),
  T('harbor', 'Backend Developer', 'Payment Gateway Sandbox Tests', ['mei'], 'todo', 'medium', '2026-03-16', '2026-04-24', 10),
  T('kinetic', 'UI & UX Designer', 'Class Booking Flow Wireframes', ['nina', 'raka'], 'progress', 'high', '2026-02-20', '2026-02-27', 10),
  T('kinetic', 'Frontend Developer', 'Trainer Schedule Calendar View', ['daniel'], 'todo', 'medium', '2026-02-27', '2026-03-20', 14),
  T('kinetic', 'Backend Developer', 'Membership Plans API', ['james', 'raka'], 'todo', 'high', '2026-03-02', '2026-03-25', 18),
  T('verde', 'UI & UX Designer', 'Product Page Photography Guide', ['nina'], 'done', 'low', '2026-01-20', '2026-02-12', 6),
  T('verde', 'Frontend Developer', 'Optimize Page Speed and Core Web Vitals', ['daniel', 'raka', 'kevinh'], 'done', 'high', '2026-02-02', '2026-02-24', 9),
  T('verde', 'Backend Developer', 'Same-Day Delivery Slot Logic', ['rizky', 'raka'], 'review', 'high', '2026-02-10', '2026-03-03', 16),
  T('orbit', 'UI & UX Designer', 'Tracking Page Discovery Workshop', ['sarah', 'raka'], 'todo', 'medium', '2026-04-15', '2026-04-24', 6),
  T('maple', 'UI & UX Designer', 'Appointment Reminder Templates', ['nina', 'raka'], 'todo', 'medium', '2026-02-25', '2026-03-04', 5),
  T('maple', 'Backend Developer', 'Clinic Calendar Sync', ['rizky'], 'todo', 'low', '2026-03-09', '2026-04-15', 12),
]

export const ACTIVITY = [
  { who: 'sarah', text: [['Moved “Homepage Wireframes” from '], ['In Progress', 'blue'], [' → '], ['Review.', 'purple']], when: '2h ago', project: 'harbor' },
  { who: 'aisha', text: [['Updated “Login API Integration” from '], ['To Do', 'orange'], [' → '], ['In Progress.', 'blue']], when: '6h ago', project: 'harbor' },
  { who: 'kevinh', text: [['Changed status of “Mobile UI Bug Fixes” from Review → Approved.']], when: '12h ago', project: 'harbor' },
  { who: 'mei', text: [['Updated “Dashboard Layout Exploration” from '], ['To Do', 'orange'], [' → '], ['In Progress.', 'blue']], when: 'Feb 9, 2026, 11:00 AM', project: 'harbor' },
  { who: 'kevinl', text: [['Updated “Order History Endpoint” from '], ['To Do', 'orange'], [' → '], ['In Progress.', 'blue']], when: 'Feb 8, 2026, 4:20 PM', project: 'harbor' },
  { who: 'nina', text: [['Uploaded “class-booking-v1.fig” to Class Booking Flow Wireframes.']], when: 'Feb 7, 2026, 9:10 AM', project: 'kinetic' },
]

export const MEETINGS = [
  { title: 'Sprint Planning', when: 'Feb 24, 2026 · 10:00', people: ['sarah', 'aisha', 'mei'] },
  { title: 'Design Review: Dashboard', when: 'Feb 25, 2026 · 14:00', people: ['david', 'sarah'] },
  { title: 'Client Check-in with Harbor', when: 'Feb 26, 2026 · 09:30', people: ['raka', 'aisha'] },
  { title: 'Backend Sync', when: 'Feb 27, 2026 · 13:00', people: ['kevinl', 'mei'] },
  { title: 'Sprint Retrospective', when: 'Mar 2, 2026 · 16:00', people: ['kevinh', 'sarah'] },
]

/* ---------------- Forms ---------------- */
export const FORMS = [
  { id: 'f1', name: 'Form Contact Landingpage', count: 128, status: 'published', updated: 'Feb 20, 2026 · 14:00' },
  { id: 'f2', name: 'Form Contact Leads', count: 10, status: 'draft', updated: 'Feb 20, 2026 · 14:00' },
  { id: 'f3', name: 'Form Contact Client Brief', count: 1240, status: 'published', updated: 'Feb 19, 2026 · 09:12' },
  { id: 'f4', name: 'Newsletter Signup', count: 540, status: 'published', updated: 'Feb 18, 2026 · 16:45' },
  { id: 'f5', name: 'Client Onboarding Form', count: 0, status: 'draft', updated: 'Feb 17, 2026 · 11:30' },
  { id: 'f6', name: 'Feedback & Suggestions', count: 240, status: 'published', updated: 'Feb 15, 2026 · 08:05' },
  { id: 'f7', name: 'Event Registration Form', count: 340, status: 'published', updated: 'Feb 12, 2026 · 10:00' },
  { id: 'f8', name: 'Project Brief Submission', count: 852, status: 'published', updated: 'Feb 10, 2026 · 13:20' },
  { id: 'f9', name: 'Support Ticket Form', count: 0, status: 'draft', updated: 'Feb 9, 2026 · 15:10' },
  { id: 'f10', name: 'Lead Capture: Landing Page', count: 0, status: 'draft', updated: 'Feb 6, 2026 · 17:40' },
]

export const SUBMISSIONS = [
  ['Brightwave Studio', 'hello@brightwave.co', 'Need a new landing page and blog setup for product launch', '3 to 4 weeks', '$2,000 to $4,000'],
  ['Nova Digital', 'contact@novadigital.io', 'CRM and website integration for client management', '1 to 2 months', '$5,000 to $8,000'],
  ['GreenLeaf Co.', 'info@greenleaf.co', 'Content website with CMS and resource pages', '1 month', '$1,500 to $3,000'],
  ['Apex Consulting', 'team@apexconsulting.com', 'Redesign marketing site and lead capture forms', '2 to 3 months', '$4,000 to $7,000'],
  ['Urban Craft', 'hello@urbancraft.shop', 'E-commerce landing pages and newsletter signup', '2 to 4 weeks', '$2,500 to $5,000'],
  ['Flowstack', 'hi@flowstack.io', 'Blog, case studies, and SEO content structure', '1 to 2 months', '$3,000 to $6,000'],
  ['Silverline Media', 'contact@silverlinemedia.co', 'Client onboarding form and project brief system', '3 weeks', '$1,000 to $2,500'],
  ['NextGen Labs', 'admin@nextgenlabs.ai', 'Product website with AI-focused content', '2 months', '$6,000 to $10,000'],
  ['Horizon Group', 'support@horizongroup.com', 'Corporate website and internal resource hub', '1 to 3 months', '$5,000 to $9,000'],
  ['Bloom Agency', 'hello@bloomagency.co', 'Campaign landing pages and analytics setup', '1 month', '$2,000 to $4,500'],
]

export const FORM_FIELDS = [
  { id: 'first', type: 'text', label: 'First Name', value: 'Nadia', half: true },
  { id: 'last', type: 'text', label: 'Last Name', value: 'Hartono', half: true },
  { id: 'email', type: 'email', label: 'Email', value: 'nadia@mapledental.co' },
  { id: 'company', type: 'text', label: 'Company', value: 'Maple Dental' },
  { id: 'service', type: 'select', label: 'Services', value: 'Project Development', options: ['Project Development', 'UI/UX Design', 'Maintenance'] },
  { id: 'budget', type: 'text', label: 'Project Budget', value: '$1,000 to $2,000' },
  { id: 'desc', type: 'textarea', label: 'Description', value: 'We need a booking page for three clinic branches, with reminders by email and WhatsApp.' },
]

export const FORM_TEMPLATES = [
  { id: 'ft1', name: 'Contact Form', uses: '18k', likes: '12k', trending: true, cat: 'Website Development' },
  { id: 'ft2', name: 'Lead Capture', uses: '18k', likes: '12k', trending: true, cat: 'Marketing' },
  { id: 'ft3', name: 'Bug Report', uses: '10.3k', likes: '959', trending: true, cat: 'Bug Report' },
  { id: 'ft4', name: 'Newsletter Signup', uses: '9.2k', likes: '1002', trending: true, cat: 'Newsletter' },
  { id: 'ft5', name: 'Client Brief', uses: '3.3k', likes: '672', cat: 'Engineering & Product' },
  { id: 'ft6', name: 'Event Registration', uses: '1840', likes: '61', cat: 'Marketing' },
  { id: 'ft7', name: 'Feedback Survey', uses: '3.3k', likes: '672', cat: 'Popular' },
]

/* ---------------- Templates ---------------- */
export const CATEGORIES = ['All Category', 'Popular', 'Website Development', 'Bug Report', 'Newsletter', 'Marketing', 'Engineering & Product']

export const TEMPLATES = [
  { id: 'p1', name: 'Landing Page Launch', cat: 'Website Development', uses: '18k', likes: 12000, trending: true, color: '#4F46E5',
    desc: 'A ready-to-use landing page template designed for startups, solo founders, and small teams who want to launch fast without technical complexity. This template helps you present your product clearly, capture leads, and manage follow-ups, all in one workspace.',
    perfect: ['Product launches', 'MVP validation', 'Service or SaaS landing pages'],
    tasks: ['Define landing page goal and target audience', 'Customize headline, subheadline, and CTA', 'Add product or service description', 'Upload visuals or screenshots', 'Set up contact form fields', 'Review SEO title and meta description', 'Preview landing page on desktop & mobile', 'Publish landing page', 'Monitor incoming leads', 'Follow up with prospects'],
    forms: [
      { name: 'Contact & Lead Capture Form', fields: ['Full Name', 'Email Address', 'Company Name', 'Project Description', 'Budget Range', 'Preferred Timeline', 'Message / Additional Notes'] },
      { name: 'Customer Service Form', fields: ['Full Name', 'Email Address', 'Order or Account Number', 'Issue Category', 'Message'] },
    ],
    apps: ['gdocs', 'slack', 'ganalytics'] },
  { id: 'p2', name: 'Bug Triage Board', cat: 'Bug Report', uses: '18k', likes: 12000, trending: true, color: '#DC2626',
    desc: 'Collect bug reports in one place, sort them by severity and move each one from report to fix with a clear owner.',
    perfect: ['Product teams', 'QA cycles', 'Post-launch support'],
    tasks: ['Set severity levels', 'Connect the bug report form', 'Triage new reports daily', 'Assign owners', 'Verify fixes on staging', 'Close and notify reporters'],
    forms: [{ name: 'Bug Report Form', fields: ['Reporter Email', 'Page or Feature', 'Steps to Reproduce', 'Expected Result', 'Screenshot'] }],
    apps: ['slack', 'gdocs'] },
  { id: 'p3', name: 'Newsletter Campaign', cat: 'Newsletter', uses: '10.3k', likes: 959, trending: true, color: '#0EA5E9',
    desc: 'Plan, write and send a monthly newsletter with a simple review loop and a signup form that feeds your list.',
    perfect: ['Content teams', 'Community updates', 'Product news'],
    tasks: ['Pick the monthly theme', 'Draft the main story', 'Collect product updates', 'Design the email', 'Proofread and test', 'Schedule the send'],
    forms: [{ name: 'Newsletter Signup', fields: ['Email Address', 'First Name', 'Topics of Interest'] }],
    apps: ['gdocs', 'ganalytics'] },
  { id: 'p4', name: 'Marketing Sprint', cat: 'Marketing', uses: '9.2k', likes: 1002, trending: true, color: '#F97316',
    desc: 'A two-week sprint for campaign work: brief, assets, launch and a short report at the end.',
    perfect: ['Campaign launches', 'Seasonal promos', 'Small marketing teams'],
    tasks: ['Write the campaign brief', 'Design social assets', 'Build the landing page', 'Launch ads', 'Report results'],
    forms: [{ name: 'Campaign Request', fields: ['Requester', 'Goal', 'Budget', 'Deadline'] }],
    apps: ['slack', 'ganalytics'] },
  { id: 'p5', name: 'Product Roadmap', cat: 'Engineering & Product', uses: '3.3k', likes: 672, color: '#16A34A',
    desc: 'Turn ideas into a quarterly roadmap with clear milestones the whole team can follow.',
    perfect: ['Product managers', 'Quarterly planning', 'Stakeholder updates'],
    tasks: ['Gather feature requests', 'Score by impact and effort', 'Group into milestones', 'Share the roadmap', 'Review monthly'],
    forms: [{ name: 'Feature Request', fields: ['Name', 'Email', 'Feature Idea', 'Why it matters'] }],
    apps: ['gdocs', 'slack'] },
  { id: 'p6', name: 'Client Onboarding', cat: 'Popular', uses: '1840', likes: 6, color: '#7C3AED',
    desc: 'Welcome new clients with a repeatable checklist, a kickoff call and a brief form they fill in themselves.',
    perfect: ['Agencies', 'Freelancers', 'Consultancies'],
    tasks: ['Send welcome email', 'Collect the project brief', 'Schedule kickoff call', 'Share access and tools', 'Confirm first milestone'],
    forms: [{ name: 'Client Brief', fields: ['Company Name', 'Contact Person', 'Goals', 'Budget Range', 'Timeline'] }],
    apps: ['gdocs', 'slack', 'ganalytics'] },
  { id: 'p7', name: 'Content Calendar', cat: 'Marketing', uses: '3.3k', likes: 672, color: '#DB2777',
    desc: 'Plan blog posts and social content week by week, with owners and due dates in one view.',
    perfect: ['Social media teams', 'Blogs', 'Brand accounts'],
    tasks: ['List content pillars', 'Plan the month', 'Write drafts', 'Review and schedule', 'Track performance'],
    forms: [{ name: 'Content Idea', fields: ['Title', 'Channel', 'Notes'] }],
    apps: ['gdocs'] },
]

/* ---------------- Apps ---------------- */
export const APPS = [
  { id: 'gdocs', name: 'Google Docs', icon: '/brand/gdocs.png', desc: 'Attach and edit docs right inside your tasks', installed: true, rating: 4.5, uses: '18k', likes: '12k' },
  { id: 'slack', name: 'Slack', icon: '/brand/slack.png', desc: 'Send task and form updates to your channels', installed: true, rating: 4.5, uses: '18k', likes: '12k' },
  { id: 'ganalytics', name: 'Google Analytics', icon: '/brand/ganalytics.png', desc: 'See traffic for pages built in Form Builder', installed: true, rating: 4.5, uses: '18k', likes: '12k' },
  { id: 'leadly', name: 'Leadly', icon: '/brand/leadly.svg', desc: 'CRM for turning form submissions into deals', installed: false, rating: 4.7, uses: '9.4k', likes: '5.1k', family: true },
  { id: 'supportly', name: 'Supportly', icon: '/brand/supportly.svg', desc: 'Customer support inbox for tickets and calls', installed: false, rating: 4.8, uses: '11k', likes: '6.3k', family: true, demo: 'https://supportly-demo-delta.vercel.app/' },
  { id: 'postly', name: 'Postly', icon: '/brand/postly.svg', desc: 'Plan and schedule social media posts', installed: false, rating: 4.6, uses: '7.8k', likes: '3.9k', family: true },
]

export const APP_DETAILS = {
  slack: {
    does: 'The Slack app connects Planly with your Slack workspace, sending important updates directly to your channels or private messages. This helps your team stay informed without constantly switching between tools.',
    solves: 'Important updates often get missed when they live inside different apps. With Slack integration, Planly brings key activity, like new leads, task updates, or form submissions, straight to where your team already communicates. No more checking dashboards. No more missed updates.',
    can: ['Receive important Planly updates directly in Slack', 'Reduce context switching between tools', 'Keep your team aligned in real time'],
    highlights: ['Real-time notifications for leads, tasks, and updates', 'Channel-based updates for teams or projects', 'Team-friendly alerts that are clear and easy to read'],
  },
  gdocs: {
    does: 'Google Docs lets you attach briefs, specs and meeting notes to any task, then open and edit them without leaving Planly.',
    solves: 'Project documents tend to scatter across shared drives and chat threads. Linking them to the task they belong to means everyone finds the latest version in one click.',
    can: ['Attach a doc to a task or project', 'Preview docs inside the task drawer', 'Create a new doc from a task with one click'],
    highlights: ['Always opens the latest version', 'Respects your Google sharing settings', 'Works with Sheets and Slides too'],
  },
  ganalytics: {
    does: 'Google Analytics shows visits, sources and conversions for every page and form you publish with Form Builder.',
    solves: 'It is hard to know whether a landing page works when traffic data lives in another tool. Planly puts the numbers next to the form submissions they lead to.',
    can: ['See visits and conversion rate per form', 'Compare traffic sources for a campaign', 'Share a weekly traffic summary with the team'],
    highlights: ['Connect a property in a few clicks', 'Numbers refresh every hour', 'No extra tracking code to install'],
  },
  leadly: {
    does: 'Leadly is the CRM in the Planly family. Every form submission can become a lead, with its owner, stage and follow-up date.',
    solves: 'Leads from contact forms often sit in an inbox until someone remembers them. Leadly turns each submission into a deal your team can track to a close.',
    can: ['Turn form submissions into leads automatically', 'Assign an owner and a follow-up date', 'Create a project when a deal is won'],
    highlights: ['Pipeline view with drag and drop', 'Reminders for overdue follow-ups', 'Shares contacts with Planly projects'],
  },
  supportly: {
    does: 'Supportly is the customer support inbox in the Planly family. Tickets, chats and calls arrive in one place, and any of them can become a task for your team.',
    solves: 'Bug reports and client requests get lost between email and chat. Supportly collects them, and a single click sends the work to the right project board.',
    can: ['Turn a ticket into a Planly task', 'See the task status from inside the ticket', 'Notify the customer when the task is done'],
    highlights: ['Shared inbox for email, chat and calls', 'Ticket and task stay linked both ways', 'Try the live demo from this page'],
  },
  postly: {
    does: 'Postly plans and schedules social media posts. Campaign posts can be linked to the marketing tasks that produce them.',
    solves: 'Content calendars and the tasks behind them usually live in separate tools. Postly keeps the schedule and the work in sync.',
    can: ['Schedule posts from a marketing task', 'See upcoming posts on the project timeline', 'Get notified when a post goes live'],
    highlights: ['Supports the major social networks', 'Calendar and list views', 'Approval step before publishing'],
  },
}
export const appDetail = (app) => APP_DETAILS[app.id] || {
  does: `${app.name} connects with Planly and brings its features next to your projects and tasks.`,
  solves: `Switching between tools slows small teams down. ${app.name} brings that work next to your projects and tasks, so everything stays in one place.`,
  can: [app.desc, 'Link records to projects and tasks', 'Share updates with your team'],
  highlights: ['Set up in under a minute', 'Works with every Planly plan', 'Data stays in your workspace'],
}

export const REVIEWS = [
  { who: 'mei', stars: 5, when: '2 weeks ago', text: 'Set it up in a minute and the team stopped asking where updates are. Exactly what we needed.' },
  { who: 'daniel', stars: 4, when: '1 month ago', text: 'Works well. I would love a way to mute updates from archived projects.' },
  { who: 'nina', stars: 5, when: '2 months ago', text: 'Clean, quiet notifications. Our clients get their form replies faster now.' },
]

export const NOTIFICATIONS = [
  { who: 'aisha', text: 'moved “Implement Homepage Layout” to Review', when: '2h ago', unread: true },
  { who: 'sarah', text: 'mentioned you in “Create Dashboard UI Components”', when: '3h ago', unread: true },
  { who: 'kevinl', text: 'asked for a deadline change on “Build Loyalty Points API”', when: 'Yesterday' },
  { who: 'nina', text: 'shared “class-booking-v1.fig” in Kinetic Gym', when: 'Feb 22' },
]
