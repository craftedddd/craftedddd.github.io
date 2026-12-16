import { useCallback, useEffect, useMemo, useState } from 'react'
import { Menu, Search, ArrowLeft } from 'lucide-react'
import Sidebar from './components/Sidebar'
import TicketList from './components/TicketList'
import TicketView from './components/TicketView'
import Contacts from './components/Contacts'
import KnowledgeBase from './components/KnowledgeBase'
import CommandPalette from './components/CommandPalette'
import { CreateTicket, AddTask, CreateContact } from './components/Modals'
import { IncomingCall, CallBar, DemoBadge, NotAvailable } from './components/Extras'
import { useToast, nowTime, useMedia, registerName } from './components/ui'
import { TICKETS, CONTACTS, FOLDERS, WORKSPACE } from './data/seed'

const REPLIES = {
  'SPT-153': 'That would be great, thank you! Something around May 14 or 15 would work for me 🙏',
  'SPT-154': 'Thank you so much for sorting this out so quickly!',
  'SPT-155': 'Got it, thank you! See you on Friday 🏝️',
}
const logMsg = (text) => ({ id: 'l' + Date.now() + Math.random(), kind: 'log', time: nowTime(), text })

function applyStatus(t, s) {
  const keep = t.folder.filter((f) => !['open', 'pending', 'resolved', 'snoozed'].includes(f))
  const folder = s === 'Resolved' ? [...keep, 'resolved'] : s === 'Pending' ? [...keep, 'open', 'pending'] : [...keep, 'open']
  return { ...t, status: s, folder }
}

export default function App({ onReset }) {
  const toast = useToast()
  const phone = useMedia('(max-width: 767px)')
  const [tickets, setTickets] = useState(() => structuredClone(TICKETS))
  const [contacts, setContacts] = useState(() => structuredClone(CONTACTS))
  const [page, setPage] = useState('tickets')
  const [folder, setFolder] = useState('assigned')
  const [contactView, setContactView] = useState('all')
  const [activeId, setActiveId] = useState('SPT-153')
  const [tab, setTab] = useState('conv')
  const [panel, setPanel] = useState(null)
  const [listHidden, setListHidden] = useState(false)
  const [mView, setMView] = useState('list')
  const [drawer, setDrawer] = useState(false)
  const [modal, setModal] = useState(null)
  const [kbArticle, setKbArticle] = useState(null)
  const [call, setCall] = useState(null)
  const [callBadge, setCallBadge] = useState(1)
  const [replied, setReplied] = useState({})

  const ticket = tickets.find((t) => t.id === activeId) || tickets[0]
  const contact = contacts.find((c) => c.id === ticket.contactId)
  const inFolder = useMemo(() => tickets.filter((t) => t.folder.includes(folder)), [tickets, folder])
  const counts = useMemo(() => Object.fromEntries(FOLDERS.map((f) => [f.id, tickets.filter((t) => t.folder.includes(f.id)).length])), [tickets])
  const pos = inFolder.findIndex((t) => t.id === activeId)

  const update = useCallback((id, fn) => setTickets((ts) => ts.map((t) => (t.id === id ? fn(t) : t))), [])

  const open = (id) => {
    setActiveId(id); setTab('conv'); setMView('chat'); setPage('tickets')
    update(id, (t) => ({ ...t, unread: 0 }))
  }
  const goFolder = (f) => {
    setPage('tickets'); setFolder(f); setDrawer(false); setMView('list')
    const first = tickets.find((t) => t.folder.includes(f))
    if (first && !tickets.find((t) => t.id === activeId)?.folder.includes(f)) { setActiveId(first.id); setTab('conv') }
  }
  const nav = (p) => { setPage(p); setDrawer(false); setPanel(null) }
  const prevNext = (d) => {
    if (!inFolder.length) return
    const i = pos < 0 ? 0 : (pos + d + inFolder.length) % inFolder.length
    open(inFolder[i].id)
  }

  const send = (id) => ({ text, files, voice, resolve, channel }) => {
    const msg = { id: 'm' + Date.now(), from: 'nadia', time: nowTime(), text: text || '', files: files?.length ? files : undefined, voice }
    update(id, (t) => {
      let next = { ...t, messages: [...t.messages, msg], unread: 0, draft: '', channel: channel || t.channel }
      if (resolve) next = applyStatus({ ...next, messages: [...next.messages, logMsg(`Status changed: ${t.status} → Resolved`)] }, 'Resolved')
      return next
    })
    toast(resolve ? 'Reply sent and ticket resolved' : voice ? 'Voice note sent' : 'Reply sent')
    const t = tickets.find((x) => x.id === id)
    if (resolve || !t?.contactId) return
    if (!replied[id]) {
      setReplied((r) => ({ ...r, [id]: true }))
      setTimeout(() => update(id, (x) => ({ ...x, messages: [...x.messages.map((m) => (m.id === msg.id ? { ...m, seen: true } : m)), { id: 'r' + Date.now(), from: x.contactId, time: nowTime(), text: REPLIES[id] || 'Thanks a lot, that really helps! 🙏' }] })), 3800)
    } else {
      setTimeout(() => update(id, (x) => ({ ...x, messages: x.messages.map((m) => (m.id === msg.id ? { ...m, seen: true } : m)) })), 2000)
    }
  }
  const setStatus = (s) => {
    if (s === ticket.status) return
    update(ticket.id, (t) => applyStatus({ ...t, messages: [...t.messages, logMsg(`Status changed: ${t.status} → ${s}`)] }, s))
    toast(`Ticket marked as ${s}`)
  }

  const createTicket = (f) => {
    const id = 'SPT-' + (161 + tickets.filter((t) => Number(t.id.slice(4)) > 160).length)
    const t = {
      id, contactId: f.contactId, channel: f.channel, priority: f.priority, tag: f.tag, vip: contacts.find((c) => c.id === f.contactId)?.vip,
      timer: null, age: 'now', unread: 0, status: 'Open', folder: ['assigned', 'open'], assignees: ['nadia'],
      summary: `Outbound ticket created by Nadia: ${f.subject || f.tag}.`,
      messages: [{ id: 'm1', from: 'nadia', time: nowTime(), text: f.text }, logMsg(`Ticket created, ${f.priority}, ${f.tag}`)], draft: '',
    }
    setTickets((ts) => [t, ...ts]); setModal(null); setFolder('assigned'); open(id)
    toast(`Ticket #${id} created`)
  }
  const createTask = (task) => {
    update(ticket.id, (t) => ({ ...t, tasks: [...(t.tasks || []), task] }))
    setModal(null); setTab('task'); toast('Task created')
  }
  const createContact = (f) => {
    const id = 'c' + Date.now()
    registerName(id, f.name)
    setContacts((cs) => [{ id, name: f.name.trim(), email: f.email, phone: f.phone, instagram: f.instagram, created: 'Today', updated: 'Just now', tag: 'No Response', channels: f.phone ? ['whatsapp'] : ['gmail'] }, ...cs])
    setModal(null); toast(`${f.name.trim()} added to contacts`)
  }
  const deleteContacts = (ids) => {
    setContacts((cs) => cs.filter((c) => !ids.includes(c.id)))
    toast(ids.length > 1 ? `${ids.length} contacts deleted` : 'Contact deleted')
  }
  const messageContact = (cid) => {
    const t = tickets.find((x) => x.contactId === cid && x.status !== 'Resolved')
    if (t) { if (!t.folder.includes(folder)) setFolder(t.folder[0]); open(t.id) }
    else setModal({ kind: 'ticket', contactId: cid })
  }
  const openArticle = (id) => { setKbArticle(id); setPanel(null); setPage('kb') }

  const endCall = (who, secs) => {
    setCall(null)
    const tid = who.ticketId
    if (tid) update(tid, (t) => ({ ...t, messages: [...t.messages, logMsg(secs ? `Call with ${who.name} ended, ${Math.floor(secs / 60)}m ${secs % 60}s` : `Call to ${who.name} cancelled`)] }))
    toast(secs ? 'Call ended and logged to the ticket' : 'Call cancelled')
  }

  const runCmd = (id) => {
    setModal(null)
    if (id === 'new-ticket') setModal('ticket')
    else if (id === 'add-task') { setPage('tickets'); setModal('task') }
    else if (id === 'resolve') { setPage('tickets'); setStatus('Resolved') }
    else if (id === 'new-contact') setModal('contact')
    else if (id === 'panel') { setPage('tickets'); setPanel((p) => (p ? null : 'details')) }
    else if (id === 'shortcuts') { setPage('tickets'); setPanel('shortcuts') }
    else if (id.startsWith('go:')) { const p = id.slice(3); p === 'tickets' ? goFolder(folder) : nav(p) }
    else if (id.startsWith('ticket:')) { const tid = id.slice(7); const t = tickets.find((x) => x.id === tid); if (t && !t.folder.includes(folder)) setFolder(t.folder[0]); open(tid) }
  }

  // Global keyboard shortcuts
  useEffect(() => {
    const h = (e) => {
      const mod = e.metaKey || e.ctrlKey
      const typing = /INPUT|TEXTAREA/.test(e.target.tagName) || e.target.isContentEditable
      if (mod && e.key.toLowerCase() === 'k') { e.preventDefault(); setModal((m) => (m === 'cmd' ? null : 'cmd')) }
      else if (mod && e.key === '.') { e.preventDefault(); setPanel((p) => (p ? null : 'details')) }
      else if (mod && e.key === '/') { e.preventDefault(); setPanel('shortcuts') }
      else if (mod && e.shiftKey && /^Digit[1-4]$/.test(e.code) && page === 'tickets') { e.preventDefault(); setTab(['conv', 'task', 'activity', 'notes'][Number(e.code.slice(5)) - 1]) }
      else if (mod && !typing && (e.key === 'ArrowUp' || e.key === 'ArrowDown') && page === 'tickets') { e.preventDefault(); prevNext(e.key === 'ArrowUp' ? -1 : 1) }
      else if (e.key === 'Escape' && !modal) { setPanel(null); setDrawer(false) }
    }
    document.addEventListener('keydown', h)
    return () => document.removeEventListener('keydown', h)
  })

  const title = page === 'tickets' ? FOLDERS.find((f) => f.id === folder)?.label : page === 'contacts' ? 'Contacts' : page === 'kb' ? 'Knowledge Base' : WORKSPACE.name

  return (
    <div className="app">
      <header className="m-bar">
        {phone && page === 'tickets' && mView === 'chat'
          ? <button className="icon-btn" aria-label="Back to tickets" onClick={() => setMView('list')}><ArrowLeft size={20} /></button>
          : <button className="icon-btn" aria-label="Open menu" onClick={() => setDrawer(true)}><Menu size={20} /></button>}
        <img src={WORKSPACE.logo} alt="" />
        <p className="semibold grow ellipsis">{title}</p>
        <button className="icon-btn" aria-label="Search and commands" onClick={() => setModal('cmd')}><Search size={20} /></button>
      </header>

      <Sidebar page={page} folder={folder} counts={counts} open={drawer} contactView={contactView}
        onContactView={(v) => { setContactView(v); setDrawer(false) }}
        onNav={nav} onFolder={goFolder} onClose={() => setDrawer(false)} callBadge={callBadge}
        onCall={() => { setDrawer(false); if (call) return; if (callBadge) setCall({ phase: 'incoming' }); else toast('No incoming calls right now') }} />

      <main className={`main view-${mView}`}>
        {page === 'tickets' && (<>
          {!listHidden && <TicketList tickets={tickets} contacts={contacts} folder={folder} activeId={phone && mView === 'list' ? null : activeId} onOpen={open} onCreate={() => setModal('ticket')} onHide={() => setListHidden(true)} toast={toast} />}
          {(!phone || mView === 'chat') && ticket && (
            <TicketView ticket={ticket} contact={contact} tab={tab} setTab={setTab} panel={panel} setPanel={setPanel}
              listHidden={listHidden} onShowList={() => setListHidden(false)} onBack={() => setMView('list')}
              onPrevNext={prevNext} position={pos >= 0 ? `${pos + 1} of ${inFolder.length}` : ''}
              onSend={send(ticket.id)} onStatus={setStatus}
              onCall={() => setCall({ phase: 'active', outbound: true, who: { id: ticket.contactId, name: contact?.name || ticket.guest?.name, ticketId: ticket.id } })}
              onOpenCmd={() => setModal('cmd')} onAddTask={() => setModal('task')}
              onUpdateTask={(tid, patch) => update(ticket.id, (t) => ({ ...t, tasks: t.tasks.map((k) => (k.id === tid ? { ...k, ...patch } : k)) }))}
              onAddNote={(text) => update(ticket.id, (t) => ({ ...t, notes: [...(t.notes || []), { id: 'n' + Date.now(), from: 'nadia', role: 'Support Agent', time: nowTime(), text }] }))}
              toast={toast} onOpenArticle={openArticle} />
          )}
        </>)}
        {page === 'contacts' && <Contacts contacts={contacts} tickets={tickets} view={contactView} onCreate={() => setModal('contact')} onDelete={deleteContacts} onMessage={messageContact} onOpenTicket={(id) => runCmd('ticket:' + id)} toast={toast} />}
        {page === 'kb' && <KnowledgeBase key={kbArticle || 'kb'} initial={kbArticle} toast={toast} />}
        {!['tickets', 'contacts', 'kb'].includes(page) && <NotAvailable page={page} onBack={() => goFolder(folder)} />}
      </main>

      <DemoBadge onReset={onReset} />

      {(modal === 'ticket' || modal?.kind === 'ticket') && <CreateTicket contacts={contacts.filter((c) => !c.hidden)} initialContact={modal?.contactId} onClose={() => setModal(null)} onCreate={createTicket} />}
      {modal === 'task' && <AddTask onClose={() => setModal(null)} onCreate={createTask} />}
      {modal === 'contact' && <CreateContact onClose={() => setModal(null)} onCreate={createContact} />}
      {modal === 'cmd' && <CommandPalette tickets={tickets} contacts={contacts} onClose={() => setModal(null)} run={runCmd} />}

      {call?.phase === 'incoming' && (
        <IncomingCall
          onAccept={() => { setCallBadge(0); setCall({ phase: 'active', who: { id: 'olivia', name: 'Olivia Bennett', ticketId: 'SPT-153' } }); open('SPT-153'); if (!tickets.find((t) => t.id === 'SPT-153').folder.includes(folder)) setFolder('assigned') }}
          onAssign={(p) => { setCallBadge(0); setCall(null); toast(`Call assigned to ${p === 'sofia' ? 'Sofia' : 'Nadia Rahman'}`) }}
          onMissed={() => { setCallBadge(0); setCall(null); update('SPT-153', (t) => ({ ...t, messages: [...t.messages, logMsg('Missed call from Olivia Bennett')] })); toast('Missed call logged to #SPT-153') }} />
      )}
      {call?.phase === 'active' && <CallBar who={call.who} outbound={call.outbound} onEnd={(s) => endCall(call.who, s)} />}
    </div>
  )
}
