// Dummy data for the Supportly demo. Everything here is fictional.
// Content mirrors the Figma page "↪ Support (Portfolio)" (travel scenario).

export const AGENT = {
  id: 'nadia',
  name: 'Nadia Rahman',
  email: 'nadia.rahman@voyara.travel',
  avatar: '/avatars/nadia.jpg',
}

export const WORKSPACE = { name: 'Voyara Travel', domain: 'voyara.supportly.app', logo: '/brand/voyara.png' }

export const CONTACTS = [
  { id: 'olivia', name: 'Olivia Bennett', email: 'olivia.bennett@gmail.com', phone: '+44 7700 900123', instagram: '@olivia.bennett', vip: true, created: 'Feb 11, 2026', updated: '2h ago', tag: 'Slow Response', channels: ['instagram', 'whatsapp', 'gmail'] },
  { id: 'marcus', name: 'Marcus Lee', email: 'marcus.lee@mail.com', phone: '+65 8123 4567', instagram: '@marcuslee', created: 'Feb 13, 2026', updated: '5h ago', tag: 'Fast Response', channels: ['gmail'] },
  { id: 'daniel', name: 'Daniel Prieto', email: 'daniel.prieto@mail.com', phone: '+34 612 345 678', instagram: '@dprieto', created: 'Feb 14, 2026', updated: 'Yesterday', tag: 'Fast Response', channels: ['whatsapp'] },
  { id: 'bessie', name: 'Bessie Cooper', email: 'bessie.cooper@mail.com', phone: '+1 415 555 0132', instagram: '@bessie.c', created: 'Feb 14, 2026', updated: 'Yesterday', tag: 'No Response', channels: ['gmail'] },
  { id: 'devon', name: 'Devon Lane', email: 'devon.lane@mail.com', phone: '+61 412 345 678', instagram: '@devonlane', created: 'Feb 14, 2026', updated: 'Yesterday', tag: 'Slow Response', channels: ['instagram'] },
  { id: 'jenny', name: 'Jenny Wilson', email: 'jenny.wilson@mail.com', phone: '+44 7700 900456', instagram: '@jennyw', created: 'Feb 14, 2026', updated: 'Yesterday', tag: 'No Response', channels: ['gmail'] },
  { id: 'kathryn', name: 'Kathryn Murphy', email: 'kathryn.murphy@mail.com', phone: '+1 212 555 0198', instagram: '@kathrynm', created: 'Feb 14, 2026', updated: 'Yesterday', tag: 'Fast Response', channels: ['whatsapp'] },
  { id: 'wade', name: 'Wade Warren', email: 'wade.warren@mail.com', phone: '+62 812 3456 7890', instagram: '@wadewarren', created: 'Feb 14, 2026', updated: 'Yesterday', tag: 'No Response', channels: ['gmail'] },
  // Ticket-only contacts (not in the Contacts table of the design)
  { id: 'courtney', name: 'Courtney Henry', email: 'courtney.henry@mail.com', phone: '+1 646 555 0117', instagram: '@courtneyh', created: 'Feb 15, 2026', updated: '28m ago', tag: 'Fast Response', channels: ['whatsapp'], hidden: true },
  { id: 'arlene', name: 'Arlene McCoy', email: 'arlene.mccoy@mail.com', phone: '+1 305 555 0144', instagram: '@arlene.mccoy', created: 'Feb 15, 2026', updated: '5h ago', tag: 'Slow Response', channels: ['instagram'], hidden: true },
  { id: 'ronald', name: 'Ronald Richards', email: 'ronald.richards@mail.com', phone: '+61 400 555 012', instagram: '@ronaldr', vip: true, created: 'Feb 15, 2026', updated: '5h ago', tag: 'Slow Response', channels: ['gmail'], hidden: true },
]

export const avatarOf = (id) => (id ? `/avatars/${id}.jpg` : null)

const m = (id, from, time, text, extra = {}) => ({ id, from, time, text, ...extra })
const log = (id, time, text) => ({ id, kind: 'log', time, text })

export const TICKETS = [
  {
    id: 'SPT-153', contactId: 'olivia', channel: 'gmail', priority: 'Urgent', tag: 'Cancellation', vip: true,
    timer: '1h50m', age: '10m', unread: 2, status: 'In Progress', folder: ['assigned', 'open'],
    summary: 'Customer requested a refund because the airline cancelled their flight.',
    assignees: ['LG', 'GA', 'nadia'],
    messages: [
      m('m1', 'olivia', '10.33 AM', 'Hi, my flight to Bali on May 12 was cancelled by the airline. I’d like to request a full refund for my booking.'),
      log('l1', '10.33 AM', 'Ticket created, Urgent, Cancellation'),
      m('m2', 'nadia', '10.38 AM', 'Hi Olivia, thanks for reaching out. I’m sorry to hear that your flight was cancelled. Could you please share your booking code so I can check it for you?', { seen: true }),
      m('m3', 'olivia', '10.45 AM', 'Sure, the booking code is #VY-48291', { code: '#VY-48291' }),
      log('l2', '10.54 AM', 'Internal note added by Nadia'),
      m('m4', 'nadia', '10.56 AM', 'Thanks for confirming, Olivia. Since the cancellation came from the airline, your booking is eligible for a full refund to your original payment method.\n\nYou can review our full cancellation policy here:', { seen: true, article: 'cancel-policy' }),
    ],
    draft: 'Hi Olivia, your refund of $640 has been submitted to the airline. You will receive a confirmation email as soon as it is processed. In the meantime, would you like us to look for an alternative flight to Bali for the same week?',
    tasks: [
      { id: 't1', name: 'Process Flight Refund', assignee: { team: 'Finance Team' }, due: 'Feb 18, 2026', status: 'In Progress', priority: 'High' },
      { id: 't2', name: 'Confirm Refund with Airline', assignee: { group: true }, due: 'Feb 20, 2026', status: 'To Do', priority: 'Medium' },
      { id: 't3', name: 'Offer Alternative Flight', assignee: { person: 'nadia' }, due: 'Feb 22, 2026', status: 'In Progress', priority: 'Low' },
    ],
    notes: [
      { id: 'n1', from: 'nadia', role: 'Support Agent', time: '10.38 AM', text: '@Finance Team\n\nRefund request confirmed for booking #VY-48291 (Olivia Bennett). The flight was cancelled by the airline, so it is eligible for a full refund.\nPlease proceed with full refund ($640).' },
      { id: 'n2', from: 'sofia', role: 'Finance Team', time: '10.38 AM', text: 'Thanks @Nadia\n\nCan you confirm the original payment method?' },
      { id: 'n3', from: 'nadia', role: 'Support Agent', time: '10.38 AM', text: 'Paid via credit card (Visa). No partial refund required.' },
      { id: 'n4', from: 'sofia', role: 'Finance Team', time: '10.38 AM', text: 'Refund initiated today ✅\n\nEstimated processing time: 3 to 5 business days.' },
      { id: 'n5', from: 'nadia', role: 'Support Agent', time: '10.38 AM', text: 'Noted. I’ll update the customer once the airline confirms the refund.' },
    ],
    activity: [
      { day: 'Today', items: [
        { icon: 'ticket', time: '10.33 AM', html: 'Ticket automation created, Urgent, Cancellation' },
        { icon: 'note', time: '10.54 AM', html: 'Internal note added <a>by Nadia</a>' },
        { icon: 'status', time: '10.54 AM', html: 'Status changed: <b>Pending</b> → <b>In Progress</b>' },
      ] },
      { day: 'Yesterday', items: [
        { icon: 'call', time: '6.33 AM', html: '<b>Nadia started the call</b> with <a>Olivia Bennett</a>', recording: true },
      ] },
    ],
    files: { today: [{ type: 'article', id: 'cancel-policy' }, { type: 'image', name: 'cancellation_notice.png' }], yesterday: [{ type: 'pdf', name: 'eticket_VY48291.pdf' }] },
    history: [
      { id: 'SPT-153', problem: 'Cancellation', priority: 'High', assignee: 'Finance Team', date: 'Feb 18, 2026', state: 'Open' },
      { id: 'SPT-131', problem: 'Double Charge', priority: 'Medium', assignee: 'group', date: 'Dec 20, 2025', state: 'Closed' },
    ],
  },
  {
    id: 'SPT-154', contactId: 'courtney', channel: 'whatsapp', priority: 'Medium', tag: 'Double Charge',
    timer: '28m', age: '32m', unread: 3, status: 'Open', folder: ['assigned', 'open', 'mentioned'],
    summary: 'Customer was charged twice for the same Tokyo hotel booking and wants one charge reversed.',
    assignees: ['nadia'],
    messages: [
      m('m1', 'courtney', '9.58 AM', 'My card was charged twice for the same hotel booking in Tokyo. Can you help me get one of the charges back?'),
      log('l1', '9.58 AM', 'Ticket created, Medium, Double Charge'),
      m('m2', 'courtney', '10.01 AM', 'Both charges are $312 and show the same reference number.'),
      m('m3', 'courtney', '10.02 AM', 'I attached a screenshot of my bank statement.', { attachment: 'bank_statement.png' }),
    ],
    draft: '',
    history: [{ id: 'SPT-154', problem: 'Double Charge', priority: 'Medium', assignee: 'group', date: 'Feb 18, 2026', state: 'Open' }],
  },
  {
    id: 'SPT-155', contactId: 'arlene', channel: 'instagram', priority: 'Medium', tag: 'E-Ticket',
    timer: null, age: '5h', unread: 0, status: 'Pending', folder: ['assigned', 'open', 'pending'],
    summary: 'Customer booked a Komodo island tour but has not received the e-ticket.',
    assignees: ['nadia'],
    messages: [
      m('m1', 'arlene', '5.12 AM', 'I booked a Komodo island tour yesterday but I still haven’t received my e-ticket. The tour starts on Friday.'),
      log('l1', '5.12 AM', 'Ticket created, Medium, E-Ticket'),
      m('m2', 'nadia', '5.20 AM', 'Hi Arlene, I’m checking this with our tour partner now. I’ll send the e-ticket to your email within the hour.', { seen: true }),
    ],
    draft: '',
  },
  {
    id: 'SPT-156', contactId: 'wade', channel: 'gmail', priority: 'Urgent', tag: 'Cancellation',
    timer: null, age: '5h', unread: 0, status: 'Open', folder: ['assigned', 'open'],
    summary: 'Customer wants to cancel a hotel booking in Seoul before the free cancellation window ends.',
    assignees: ['nadia'],
    messages: [
      m('m1', 'wade', '4.47 AM', 'I need to cancel my hotel booking in Seoul because my business trip was moved. Is it still free to cancel today?'),
      log('l1', '4.47 AM', 'Ticket created, Urgent, Cancellation'),
    ],
    draft: '',
  },
  {
    id: 'SPT-157', contactId: 'jenny', channel: 'gmail', priority: 'Low', tag: 'Cancellation',
    timer: null, age: '5h', unread: 0, status: 'Pending', folder: ['assigned', 'open', 'pending'],
    summary: 'Customer wants to remove one passenger from a group booking to Lombok.',
    assignees: ['nadia'],
    messages: [
      m('m1', 'jenny', '4.30 AM', 'Can I cancel only one passenger from our group booking to Lombok? My sister can’t join anymore.'),
      log('l1', '4.30 AM', 'Ticket created, Low, Cancellation'),
      m('m2', 'nadia', '4.41 AM', 'Hi Jenny, yes, you can. I’ll check the fare rules for that passenger and share the refund amount shortly.', { seen: true }),
    ],
    draft: '',
  },
  {
    id: 'SPT-158', contactId: 'ronald', channel: 'gmail', priority: 'Urgent', tag: 'Cancellation', vip: true,
    timer: null, age: '5h', unread: 0, status: 'Open', folder: ['assigned', 'open'],
    summary: 'Customer sent visa documents and needs them reviewed before the group tour is confirmed.',
    assignees: ['nadia'],
    messages: [
      m('m1', 'ronald', '4.05 AM', 'Please review the attached visa documents before we confirm the group tour. We need the confirmation by tomorrow.', { attachment: 'visa_documents.pdf' }),
      log('l1', '4.05 AM', 'Ticket created, Urgent, Cancellation'),
    ],
    draft: '',
  },
  {
    id: 'SPT-149', contactId: 'marcus', channel: 'gmail', priority: 'Low', tag: 'Travel Documents',
    timer: null, age: '2d', unread: 0, status: 'Resolved', folder: ['resolved'],
    summary: 'Customer asked which documents are needed for a transit in Singapore. Resolved.',
    assignees: ['nadia'],
    messages: [
      m('m1', 'marcus', 'Mon 2.10 PM', 'Do I need a transit visa for a 6 hour layover in Singapore?'),
      log('l1', 'Mon 2.10 PM', 'Ticket created, Low, Travel Documents'),
      m('m2', 'nadia', 'Mon 2.18 PM', 'Hi Marcus, for most passports you don’t need a visa for a layover under 96 hours as long as you stay in the transit area. Have a great trip!', { seen: true }),
      log('l2', 'Mon 2.30 PM', 'Status changed: In Progress → Resolved'),
    ],
    draft: '',
  },
  {
    id: 'SPT-160', contactId: null, unassigned: true, channel: 'whatsapp', priority: 'Medium', tag: 'Bookings',
    timer: null, age: '12m', unread: 1, status: 'Open', folder: ['unassigned', 'open'],
    summary: 'New customer asking about changing a travel date.',
    assignees: [],
    guest: { name: '+62 811 2233 4455' },
    messages: [
      m('m1', 'guest', '11.02 AM', 'Hello, can I move my Bali villa booking to next month?'),
      log('l1', '11.02 AM', 'Ticket created, Medium, Bookings'),
    ],
    draft: '',
  },
]

export const FOLDERS = [
  { id: 'assigned', label: 'Assigned to Me' },
  { id: 'drafts', label: 'Drafts' },
  { id: 'mentioned', label: 'Mentioned' },
  { id: 'unassigned', label: 'Unassigned' },
  { id: 'open', label: 'All Open Tickets' },
  { id: 'pending', label: 'Pending' },
  { id: 'snoozed', label: 'Snoozed' },
  { id: 'resolved', label: 'Resolved' },
]

export const ARTICLES = [
  { id: 'cancel-booking', cat: 'Bookings', title: 'How to Cancel a Booking', slug: 'cancel-booking', edited: '1 day ago',
    body: ['You can cancel most bookings directly from the My Trips page. Flights, hotels, and tours cancelled at least 48 hours before departure or check-in are eligible for a refund, minus any non-refundable fees from the airline or property. If the airline or provider cancels your trip, you will receive a full refund.', 'To start, open your booking, choose Cancel Booking, and select the reason for your cancellation. Our team will confirm the refund amount before anything is processed. Refunds are returned to the original payment method within 3 to 5 business days.', 'If you need any assistance, our support team is available 24/7.'] },
  { id: 'cancel-policy', cat: 'Bookings', title: 'Flight Cancellation & Refund Policy', slug: 'cancellation-policy', edited: '3 days ago',
    body: ['When an airline cancels your flight, you are entitled to a full refund or a free change to another flight. Refunds go back to the original payment method.', 'If you cancel by yourself, the refund depends on the fare rules of your ticket. We always show the refund amount before you confirm.'] },
  { id: 'refund-eligibility', cat: 'Bookings', title: 'Refund Policy & Eligibility', slug: 'refund-eligibility', edited: '1 week ago',
    body: ['Most bookings are refundable when cancelled within the free cancellation window shown on your booking page.', 'Non-refundable rates and service fees cannot be returned, except when the provider cancels the trip.'] },
  { id: 'flight-delayed', cat: 'Bookings', title: 'What to Do If Your Flight Is Delayed', slug: 'flight-delayed', edited: '2 weeks ago',
    body: ['Check the latest status in the My Trips page or with the airline. For delays over 3 hours, you may be able to change your flight for free.', 'Keep your receipts for meals or transport, some airlines will reimburse them.'] },
  { id: 'double-charge', cat: 'Payments', title: 'Why Was My Card Charged Twice?', slug: 'double-charge', edited: '4 days ago',
    body: ['Sometimes your bank shows a temporary hold together with the final charge. Holds usually disappear within 5 business days.', 'If both charges are final, contact us with your booking code and a screenshot of your statement and we will reverse the duplicate.'] },
  { id: 'download-eticket', cat: 'Payments', title: 'How to Download Your E-Ticket', slug: 'download-eticket', edited: '5 days ago',
    body: ['Open My Trips, choose your booking, and tap Download E-Ticket. The PDF is also sent to your email after payment.', 'Not in your inbox? Check the spam folder or ask us to resend it.'] },
  { id: 'installments', cat: 'Payments', title: 'Paying in Installments', slug: 'installments', edited: '1 month ago',
    body: ['Bookings above $300 can be paid in 3 or 6 monthly installments with selected credit cards.', 'The installment option appears on the payment page when your card supports it.'] },
  { id: 'insurance', cat: 'Support', title: 'Travel Insurance Coverage', slug: 'travel-insurance', edited: '2 weeks ago',
    body: ['Voyara Travel Insurance covers trip cancellation, medical emergencies, lost baggage, and flight delays over 6 hours.', 'You can add insurance during checkout or up to 24 hours after booking.'] },
  { id: 'escalate', cat: 'Support', title: 'How to Escalate an Issue', slug: 'escalate', edited: '3 weeks ago',
    body: ['If your issue is not solved within 48 hours, reply to the ticket with the word Escalate and a team lead will review it.'] },
  { id: 'visa', cat: 'Travel Documents', title: 'Visa Requirements by Destination', slug: 'visa-requirements', edited: '1 week ago',
    body: ['Visa rules change often. Always check the official embassy website of your destination before you travel.'] },
  { id: 'reset-password', cat: 'Account', title: 'How to Reset Your Account Password', slug: 'reset-password', edited: '2 months ago',
    body: ['Tap Forgot Password on the sign in page and follow the link we send to your email. The link is valid for 30 minutes.'] },
]
export const KB_CATEGORIES = ['Bookings', 'Payments', 'Support', 'Travel Documents', 'Account']
export const PANEL_ARTICLES = ['cancel-policy', 'double-charge', 'reset-password']
export const articleUrl = (a) => `help.voyara.travel/${a.slug}`

export const TEMPLATES = [
  { id: 'cancel', title: 'Cancellation Confirmed', body: 'Thanks for your patience. Your booking {{booking_code}} has been cancelled and your refund is on its way.\n\nThe amount of {{refund_amount}} will be returned to your original payment method within 3 to 5 business days, depending on your bank.\n\nIf you need help planning a new trip, just reply to this email. We’re happy to help.\n\nBest regards,\n{{agent_name}}' },
  { id: 'double', title: 'Double Charge Assistance', body: 'It looks like your card was charged more than once for booking {{booking_code}}. We have asked our finance team to reverse the duplicate charge. You will see it back on your statement within 5 business days.\n\nBest regards,\n{{agent_name}}' },
  { id: 'followup', title: 'Follow-Up Reminder', body: 'Hi {{customer_name}},\n\nJust checking in on your request. Is there anything else we can help you with for your trip?\n\nBest regards,\n{{agent_name}}' },
]

export const APPS = [
  { name: 'Time Tracker', color: '#0F766E', icon: 'clock' },
  { name: 'Flight Status', color: '#2563EB', icon: 'plane' },
  { name: 'Booking Lookup', color: '#F97316', icon: 'search' },
  { name: 'Payment Gateway', color: '#7C3AED', icon: 'card' },
]

export const SHORTCUTS = [
  { group: 'Navigation', items: [['Open Command/Search', '⌘ K'], ['Go to Tickets', '⌘ 1'], ['Go to Notification', '⌘ 2'], ['Go to Knowledge Base', '⌘ 3'], ['Go to Contacts', '⌘ 4'], ['Go to Analytics', '⌘ 5'], ['Go to Settings', '⌘ 6'], ['Toggle Right Panel', '⌘ .'], ['Close Panel / Modal', 'Esc']] },
  { group: 'Conversation Tabs', items: [['Go to Conversations Tab', '⌘ ⇧ 1'], ['Go to Task Tab', '⌘ ⇧ 2'], ['Go to Activity Logs', '⌘ ⇧ 3'], ['Go to Notes', '⌘ ⇧ 4']] },
  { group: 'Conversation Navigation', items: [['Previous Ticket', '⌘ ↑'], ['Next Ticket', '⌘ ↓'], ['Send Reply', '⌘ ↵']] },
]

export const TEAMS = [
  { name: 'Reservations Team', members: ['nadia', 'sofia'], open: true },
  { name: 'Finance Team', members: ['sofia'] },
  { name: 'Marketing Team', members: [] },
  { name: 'Dev Team', members: [] },
  { name: 'Operation Team', members: [] },
]

export const PEOPLE = { nadia: 'Nadia Rahman', sofia: 'Sofia' }

export const EMOJIS = {
  Starred: ['🙏', '👋', '🙂'],
  'Frequently Used': ['🙏', '😏', '😇'],
  'Smileys & People': ['😀', '😃', '😄', '😆', '😅', '😁', '🤣', '😂', '🙂', '🙃', '😉', '😜', '😊', '😇', '🥰', '😍', '😈', '😋', '😎', '😐', '🤩', '😘', '😗', '😚', '😙', '😶', '😛', '😝', '😌', '🤑', '😬', '🫡', '🤔', '😮', '🤗', '😴', '😪', '😵', '🤐', '🤢'],
  'Travel & Places': ['✈️', '🛫', '🛬', '🏝️', '🏨', '🗺️', '🧳', '🚆', '🚕', '⛴️'],
}
