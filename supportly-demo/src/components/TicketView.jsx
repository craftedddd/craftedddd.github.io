import { useEffect, useRef, useState } from 'react'
import { ChevronDown, ChevronUp, ChevronLeft, ClipboardCheck, EllipsisVertical, Ellipsis, Sparkles, Clock, Book, File, Image, Keyboard, Command, X, Plus, Search, Reply, Forward, Send, Copy, Bookmark, MailOpen, Trash2, PhoneCall, PhoneMissed, Play, Pause, Volume2, Download, ArrowUpDown, TicketSlash, FileText, Loader, Phone, Plane, CreditCard, ArrowLeft } from 'lucide-react'
import { IconAlarmSnooze, IconApps, IconLayoutSidebarLeftCollapse, IconTicket } from '@tabler/icons-react'
import { Avatar, AvatarStack, ChannelIcon, PriorityBadge, TagBadge, Vip, StatusBadge, Priority, Check, RichText, useOutside, useMedia } from './ui'
import Composer from './Composer'
import { AGENT, ARTICLES, APPS, SHORTCUTS, PANEL_ARTICLES, PEOPLE, articleUrl } from '../data/seed'

const TABS = [['conv', 'Conversations'], ['task', 'Task'], ['activity', 'Activity Logs'], ['notes', 'Notes']]
const RAIL = [
  ['details', IconTicket, 'Ticket Details'],
  ['files', File, 'Shared Files'],
  ['apps', IconApps, 'Your Apps'],
  ['kb', Book, 'Knowledge Base'],
  null,
  ['shortcuts', Keyboard, 'Keyboard Shortcuts'],
  ['cmd', Command, 'Command Action'],
]

export default function TicketView(props) {
  const { ticket, contact, tab, setTab, panel, setPanel, listHidden, onShowList, onBack, onPrevNext, position, onSend, onStatus, onCall, onOpenCmd, onAddTask, onUpdateTask, onAddNote, toast, onOpenArticle } = props
  const phone = useMedia('(max-width: 767px)')
  const [menu, setMenu] = useState(null)
  const ref = useOutside(!!menu, () => setMenu(null))
  const name = contact?.name || ticket.guest?.name

  const openPanel = (id) => { if (id === 'cmd') return onOpenCmd(); setPanel(panel === id ? null : id) }

  return (
    <section className="content" aria-label={`Ticket ${ticket.id}`}>
      <header className="chat-head" ref={ref}>
        <div className="chat-head-in">
          <div>
            <div className="ch-top">
              {listHidden && !phone && <button className="tool-btn tip" data-tip="Show list" aria-label="Show ticket list" onClick={onShowList}><IconLayoutSidebarLeftCollapse size={16} stroke={1.75} /></button>}
              <div className="row grow" style={{ gap: 8 }}>
                <h2 className="ch-name ellipsis" style={{ margin: 0 }}>{name}</h2>
                <span className={`badge ${ticket.priority === 'Urgent' ? 'b-urgent-soft' : ticket.priority === 'Low' ? 'b-green' : 'b-orange'}`}>{ticket.priority}</span>
              </div>
              <div className="ch-actions">
                <span className="d-only"><AvatarStack ids={ticket.assignees.length ? ticket.assignees : ['nadia']} /></span>
                <div className="icons" style={{ position: 'relative' }}>
                  <button className="icon-btn tip d-only" data-tip="Snooze" aria-label="Snooze" onClick={() => setMenu(menu === 'snooze' ? null : 'snooze')}><IconAlarmSnooze size={20} stroke={1.75} /></button>
                  <button className="icon-btn tip d-only" data-tip="Add task" aria-label="Add task" onClick={onAddTask}><ClipboardCheck size={20} strokeWidth={1.75} /></button>
                  <button className="icon-btn tip" data-tip="More" aria-label="More actions" onClick={() => setMenu(menu === 'more' ? null : 'more')}><EllipsisVertical size={20} strokeWidth={1.75} /></button>
                  {menu === 'snooze' && (
                    <div className="pop menu-pop" style={{ top: 34, right: 40 }}>
                      {['Later today', 'Tomorrow', 'Next week'].map((s) => <button key={s} className="menu-item" onClick={() => { setMenu(null); toast(`Ticket snoozed until ${s.toLowerCase()}`) }}>{s}</button>)}
                    </div>
                  )}
                  {menu === 'more' && (
                    <div className="pop menu-pop" style={{ top: 34, right: 0 }}>
                      <button className="menu-item m-only" onClick={() => { setMenu(null); onAddTask() }}><ClipboardCheck size={16} />Add task</button>
                      <button className="menu-item m-only" onClick={() => { setMenu(null); toast('Ticket snoozed until tomorrow') }}><IconAlarmSnooze size={16} />Snooze</button>
                      <button className="menu-item" onClick={() => { setMenu(null); toast('Ticket link copied') }}><Copy size={16} />Copy ticket link</button>
                      <button className="menu-item" onClick={() => { setMenu(null); toast('Marked as unread') }}><MailOpen size={16} />Mark as unread</button>
                      <button className="menu-item" onClick={() => { setMenu(null); toast('Ticket merged into #SPT-131') }}><ArrowUpDown size={16} />Merge ticket</button>
                    </div>
                  )}
                </div>
                <div style={{ position: 'relative' }}>
                  <button className="btn btn-dark" onClick={() => setMenu(menu === 'status' ? null : 'status')} aria-haspopup="menu">{phone ? 'Status' : 'Resolved'}<ChevronDown size={16} /></button>
                  {menu === 'status' && (
                    <div className="pop menu-pop" style={{ top: 40, right: 0 }}>
                      {['Open', 'In Progress', 'Pending', 'Resolved'].map((s) => (
                        <button key={s} className="menu-item" onClick={() => { setMenu(null); onStatus(s) }}>{s}{ticket.status === s && <kbd>✓</kbd>}</button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="ch-ind">
              <span className="ch-code">#{ticket.id}</span>
              <ChannelIcon channel={ticket.channel} />
              <TagBadge>{ticket.tag}</TagBadge>
              <span className="row d-only" style={{ gap: 16 }}>
                <button className="icon-btn sm" aria-label="Previous ticket" onClick={() => onPrevNext(-1)}><ChevronUp size={16} /></button>
                <button className="icon-btn sm" aria-label="Next ticket" onClick={() => onPrevNext(1)}><ChevronDown size={16} /></button>
              </span>
              <span className="t-xs muted d-only">{position}</span>
              {ticket.status === 'Resolved' && <span className="badge sm b-green">Resolved</span>}
            </div>
          </div>
          <div className="ai-card"><Sparkles size={20} strokeWidth={1.75} /><p>{ticket.summary}</p></div>
        </div>
      </header>

      <div className="tabs-wrap">
        <div className="tabs" role="tablist">
          {TABS.map(([id, label]) => (
            <button key={id} role="tab" aria-selected={tab === id} className={`tab ${tab === id ? 'active' : ''}`} onClick={() => setTab(id)}>
              {label}{id === 'notes' && ticket.notes?.length ? <span className="n">{ticket.notes.length}</span> : null}
            </button>
          ))}
        </div>
      </div>
      <div className="m-rail m-only">
        {RAIL.filter(Boolean).filter(([id]) => id !== 'shortcuts').map(([id, I, label]) => (
          <button key={id} className="chip" onClick={() => openPanel(id)}><I size={14} />{label.replace('Keyboard ', '')}</button>
        ))}
      </div>

      <div className="chat-area">
        {tab === 'conv' && <Conversation ticket={ticket} contact={contact} onSend={onSend} onCall={onCall} toast={toast} onOpenArticle={onOpenArticle} />}
        {tab === 'task' && <Tasks ticket={ticket} onAddTask={onAddTask} onUpdateTask={onUpdateTask} toast={toast} />}
        {tab === 'activity' && <Activity ticket={ticket} toast={toast} />}
        {tab === 'notes' && <Notes ticket={ticket} onAddNote={onAddNote} />}

        <aside className="rail" aria-label="Tools">
          {RAIL.map((r, i) => r ? (
            <button key={r[0]} className={`tool-btn tip ${panel === r[0] ? 'on' : ''}`} data-tip={r[2]} aria-label={r[2]} aria-pressed={panel === r[0]} onClick={() => openPanel(r[0])}>
              {(() => { const I = r[1]; return <I size={16} strokeWidth={1.75} /> })()}
            </button>
          ) : <span key={i} className="rail-sep" />)}
        </aside>
        {panel && <SidePanel kind={panel} ticket={ticket} contact={contact} onClose={() => setPanel(null)} toast={toast} onOpenArticle={onOpenArticle} />}
      </div>
    </section>
  )
}

/* ---------------- Conversation ---------------- */
function Conversation({ ticket, contact, onSend, onCall, toast, onOpenArticle }) {
  const list = useRef(null)
  const [typing, setTyping] = useState(false)
  const count = ticket.messages.length
  useEffect(() => { list.current?.scrollTo({ top: list.current.scrollHeight }) }, [ticket.id, count, typing])
  const send = (m) => {
    onSend(m)
    if (!m.resolve && ticket.contactId) {
      setTimeout(() => setTyping(true), 900)
      setTimeout(() => setTyping(false), 3800)
    }
  }
  return (
    <div className="chat-col">
      <div className="bubbles" ref={list}>
        {ticket.messages.map((m) => m.kind === 'log'
          ? <div key={m.id} className="log-line"><Clock size={16} />{m.text}<span className="dot" />{m.time}</div>
          : <Bubble key={m.id} m={m} ticket={ticket} contact={contact} toast={toast} onOpenArticle={onOpenArticle} />)}
        {typing && <div className="typing"><Avatar id={ticket.contactId} size={24} /><span><i /><i /><i /></span></div>}
      </div>
      <Composer key={ticket.id} ticket={ticket} contact={contact} onSend={send} onCall={onCall} toast={toast} />
    </div>
  )
}

function Bubble({ m, ticket, contact, toast, onOpenArticle }) {
  const [menu, setMenu] = useState(false)
  const [show, setShow] = useState(false)
  const ref = useOutside(menu || show, () => { setMenu(false); setShow(false) })
  const isAgent = m.from === 'nadia'
  const name = isAgent ? AGENT.name : m.from === 'guest' ? ticket.guest?.name : contact?.name
  const handle = ticket.channel === 'gmail' ? `<${contact?.email}>` : ticket.channel === 'whatsapp' ? contact?.phone : contact?.instagram
  const art = m.article && ARTICLES.find((a) => a.id === m.article)
  const act = (label) => { setMenu(false); setShow(false); toast(label) }
  return (
    <div ref={ref} className={`bubble ${show || menu ? 'show-actions' : ''}`} onClick={() => { if (window.matchMedia('(hover: none)').matches) setShow(true) }}>
      <div className="bubble-prof">
        <span className="who"><Avatar id={isAgent ? 'nadia' : ticket.contactId} size={24} /><span className="medium ellipsis">{name}</span></span>
        {!isAgent && handle && <span className="email d-only">{handle}</span>}
        {!isAgent && contact?.vip && <Vip />}
        <span className="dot" /><span className="bubble-time">{m.time}</span>
        {isAgent && m.seen && <span className="badge sm b-blue seen">Seen</span>}
        {isAgent && !m.seen && <span className="badge sm b-gray seen">Sent</span>}
      </div>
      <div className="bubble-actions">
        <button className="icon-btn sm" aria-label="More" onClick={(e) => { e.stopPropagation(); setMenu((s) => !s) }}><EllipsisVertical size={16} /></button>
        <button className="icon-btn sm" aria-label="Reply" onClick={(e) => { e.stopPropagation(); act('Quoted in reply') }}><Reply size={16} /></button>
        <button className="icon-btn sm" aria-label="Copy" onClick={(e) => { e.stopPropagation(); navigator.clipboard?.writeText(m.text || ''); act('Message copied') }}><Copy size={16} /></button>
      </div>
      {menu && (
        <div className="pop menu-pop" style={{ top: 34, right: 10, width: 240 }}>
          {[[Reply, 'Reply', '⌘R'], [Forward, 'Forward', '⌘F'], [Send, 'Resend', '⌘S'], [Copy, 'Copy', '⌘C']].map(([I, l, k]) => <button key={l} className="menu-item" onClick={() => act(l === 'Copy' ? 'Message copied' : `${l}: done (demo)`)}><I size={16} />{l}<kbd>{k}</kbd></button>)}
          <div className="menu-sep" />
          <button className="menu-item" onClick={() => act('Marked as important')}><Bookmark size={16} />Mark as important</button>
          <button className="menu-item" onClick={() => act('Marked as unread')}><MailOpen size={16} />Mark as unread</button>
          <button className="menu-item" onClick={() => act('Delete is disabled in the demo')}><Trash2 size={16} />Delete<kbd>⌘D</kbd></button>
        </div>
      )}
      {m.voice ? (
        <div className="voice"><Play size={16} /><span className="track"><i style={{ width: '0%' }} /></span><span className="t-xs">0:{String(m.voice).padStart(2, '0')}</span><Volume2 size={16} /></div>
      ) : m.call ? (
        <div className="voice" style={{ padding: '10px 12px' }}><PhoneMissed size={18} color="var(--red)" /><span><p className="medium">{m.call}</p><p className="t-xs muted">{m.callSub}</p></span></div>
      ) : (
        <p className="bubble-text"><RichText text={m.text} /></p>
      )}
      {art && (
        <button className="file-card" onClick={() => onOpenArticle(art.id)}>
          <Book size={20} strokeWidth={1.75} />
          <span><p>{art.title}</p><p className="t-xs muted">{articleUrl(art)}</p></span>
        </button>
      )}
      {m.files?.map((f, i) => f.article ? (
        <button key={i} className="file-card" onClick={() => onOpenArticle(f.article)}><Book size={20} /><span><p>{f.name}</p><p className="t-xs muted">{articleUrl(ARTICLES.find((a) => a.id === f.article))}</p></span></button>
      ) : (
        <button key={i} className="file-card" onClick={() => toast('Preview is not available for demo files')}><FileText size={20} /><span><p>{f.name}</p><p className="t-xs muted">PDF · 240 KB</p></span></button>
      ))}
      {m.attachment && <button className="file-card" onClick={() => toast('Preview is not available for demo files')}>{m.attachment.endsWith('png') ? <Image size={20} /> : <FileText size={20} />}<span><p>{m.attachment}</p><p className="t-xs muted">{m.attachment.endsWith('png') ? 'Image · 180 KB' : 'PDF · 1.2 MB'}</p></span></button>}
    </div>
  )
}

/* ---------------- Tasks ---------------- */
function Tasks({ ticket, onAddTask, onUpdateTask, toast }) {
  const tasks = ticket.tasks || []
  const [sel, setSel] = useState([])
  const [menu, setMenu] = useState(null)
  const ref = useOutside(!!menu, () => setMenu(null))
  const [asc, setAsc] = useState(true)
  const rows = asc ? tasks : [...tasks].reverse()
  return (
    <div className="tab-body" ref={ref}>
      <div className="tasks-head"><h2>{tasks.length} Upcoming Task</h2><button className="btn btn-outline" onClick={onAddTask}><Plus size={16} />Add Task</button></div>
      <div className="table-card" style={{ overflowX: 'auto' }}>
        <table className="tasks-table">
          <thead><tr>
            <th style={{ width: 40 }}><Check on={tasks.length > 0 && sel.length === tasks.length} onChange={(v) => setSel(v ? tasks.map((t) => t.id) : [])} label="Select all" /></th>
            <th><button className="th-sort" onClick={() => setAsc(!asc)}>Task Name <ArrowUpDown size={16} /></button></th>
            <th>Assignee</th><th>Due Date</th><th>Status</th><th>Priority</th><th style={{ width: 40 }} />
          </tr></thead>
          <tbody>
            {rows.length === 0 && <tr><td style={{ width: 40 }}><Check label="" /></td><td colSpan={6} className="muted">No tasks yet. Use Add Task to create one.</td></tr>}
            {rows.map((t) => (
              <tr key={t.id} className={sel.includes(t.id) ? 'sel' : ''} onClick={() => setSel(sel.includes(t.id) ? sel.filter((x) => x !== t.id) : [...sel, t.id])}>
                <td><Check on={sel.includes(t.id)} onChange={() => setSel(sel.includes(t.id) ? sel.filter((x) => x !== t.id) : [...sel, t.id])} label={t.name} /></td>
                <td className="medium" style={{ textDecoration: t.status === 'Done' ? 'line-through' : 'none' }}>{t.name}</td>
                <td>{t.assignee.team ? <span className="badge sm b-purple">{t.assignee.team}</span> : t.assignee.group ? <AvatarStack ids={['LG', 'GA', 'nadia']} size={32} /> : <Avatar id={t.assignee.person} size={32} />}</td>
                <td>{t.due}</td>
                <td style={{ position: 'relative' }}>
                  <button className="status-dd" onClick={(e) => { e.stopPropagation(); setMenu(menu === t.id ? null : t.id) }}><StatusBadge s={t.status} chevron={<ChevronDown size={12} />} /></button>
                  {menu === t.id && (
                    <div className="pop menu-pop" style={{ top: 40, left: 0 }}>
                      {['To Do', 'In Progress', 'Done'].map((s) => <button key={s} className="menu-item" onClick={(e) => { e.stopPropagation(); onUpdateTask(t.id, { status: s }); setMenu(null) }}>{s}</button>)}
                    </div>
                  )}
                </td>
                <td><Priority p={t.priority} /></td>
                <td><button className="icon-btn sm" aria-label="Task options" onClick={(e) => { e.stopPropagation(); onUpdateTask(t.id, { status: 'Done' }); toast(`“${t.name}” marked as done`) }}><Ellipsis size={16} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

/* ---------------- Activity ---------------- */
function Recording() {
  const [play, setPlay] = useState(true)
  const [menu, setMenu] = useState(false)
  const [t, setT] = useState(192)
  const ref = useOutside(menu, () => setMenu(false))
  useEffect(() => { if (!play) return; const i = setInterval(() => setT((x) => (x >= 506 ? 0 : x + 1)), 1000); return () => clearInterval(i) }, [play])
  const bars = Array.from({ length: 90 }, (_, i) => 6 + Math.abs(Math.sin(i * 1.3) * 22 + Math.cos(i * .5) * 8))
  const pct = t / 506
  const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
  return (
    <div className="rec-card" ref={ref}>
      <div className="row" style={{ justifyContent: 'space-between', marginBottom: 8 }}>
        <p className="medium">Call Recording</p>
        <span className="row" style={{ gap: 4 }}><button className="icon-btn sm" aria-label="Download"><Download size={16} /></button><button className="icon-btn sm" aria-label="Options" onClick={() => setMenu(!menu)}><Ellipsis size={16} /></button></span>
      </div>
      {menu && <div className="pop menu-pop" style={{ top: 36, right: 12 }}><button className="menu-item" onClick={() => setMenu(false)}>Copy Recording Link</button><button className="menu-item" onClick={() => setMenu(false)}>Add Tag</button></div>}
      <div className="wave" style={{ height: 44, cursor: 'pointer' }} onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); setT(Math.round(((e.clientX - r.left) / r.width) * 506)) }}>
        {bars.map((h, i) => <i key={i} className={i / 90 < pct ? '' : 'off'} style={{ height: h }} />)}
      </div>
      <div className="row" style={{ justifyContent: 'space-between', marginTop: 8 }}>
        <span className="t-sm muted">{fmt(t)} / 08:26</span>
        <span className="row" style={{ gap: 8 }}><button className="btn btn-outline" style={{ height: 30 }}>1.5x<ChevronDown size={14} /></button><button className="btn btn-outline" style={{ height: 30 }} onClick={() => setPlay(!play)}>{play ? <Pause size={14} /> : <Play size={14} />}{play ? 'Pause' : 'Play'}</button></span>
      </div>
    </div>
  )
}
const ACT_ICONS = { ticket: TicketSlash, note: FileText, status: Loader, call: PhoneCall, reply: Send }
function Activity({ ticket }) {
  const days = ticket.activity || [{ day: 'Today', items: ticket.messages.filter((m) => m.kind === 'log').map((m) => ({ icon: 'ticket', time: m.time, html: m.text })) }]
  return (
    <div className="tab-body">
      {days.map((d) => (
        <div key={d.day} className="act-day">
          <h3>{d.day}</h3>
          <div className="act-list">
            {d.items.map((it, i) => {
              const I = ACT_ICONS[it.icon] || Clock
              return (
                <div key={i} className="act-item">
                  <span className="act-ico"><I size={14} /></span>
                  <div style={{ paddingTop: 4, flex: 1, minWidth: 0 }}>
                    <span dangerouslySetInnerHTML={{ __html: it.html }} /> · {it.time}
                    {it.recording && <Recording />}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

/* ---------------- Notes ---------------- */
function Notes({ ticket, onAddNote }) {
  const [text, setText] = useState('')
  const notes = ticket.notes || []
  const list = useRef(null)
  useEffect(() => { list.current?.scrollTo({ top: list.current.scrollHeight }) }, [notes.length])
  const add = () => { if (!text.trim()) return; onAddNote(text.trim()); setText('') }
  return (
    <div className="chat-col" style={{ paddingTop: 12 }}>
      <div className="bubbles" ref={list} style={{ gap: 4 }}>
        {notes.length === 0 && <div className="empty"><span className="ico"><FileText size={20} /></span><p>No internal notes yet. Notes are only visible to your team.</p></div>}
        {notes.map((n) => (
          <div key={n.id} className="note">
            <div className="bubble-prof">
              <span className="who"><Avatar id={n.from} size={24} /><span className="medium">{PEOPLE[n.from]}</span></span>
              <span className={`badge sm ${n.role === 'Finance Team' ? 'b-purple' : 'b-teal'}`}>{n.role}</span>
              <span className="dot" /><span className="bubble-time">{n.time}</span>
            </div>
            <p className="note-text"><RichText text={n.text} /></p>
          </div>
        ))}
      </div>
      <div className="composer-wrap notes-composer">
        <div className="composer">
          <textarea className="cmp-text" placeholder="Write an internal note. Type @ to mention a teammate." value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') add() }} aria-label="Internal note" />
          <div className="cmp-foot">
            <div className="cmp-tools"><button className="icon-btn" onClick={() => setText(text + '@Finance Team ')}>@</button></div>
            <button className="btn btn-dark" onClick={add}>Add Note</button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------------- Side panels ---------------- */
const APP_ICON = { clock: Clock, plane: Plane, search: Search, card: CreditCard }
function SidePanel({ kind, ticket, contact, onClose, toast, onOpenArticle }) {
  const phone = useMedia('(max-width: 767px)')
  const ref = useOutside(true, onClose, '.rail, .m-rail')
  const [q, setQ] = useState('')
  const titles = { details: 'Ticket Details', files: 'Shared Files', apps: 'Your Apps', kb: 'Knowledge Base', shortcuts: 'Keyboard Shortcuts' }
  const arts = (q ? ARTICLES.filter((a) => a.title.toLowerCase().includes(q.toLowerCase())) : ARTICLES.filter((a) => PANEL_ARTICLES.includes(a.id)))
  const files = ticket.files || { today: ticket.messages.filter((m) => m.attachment).map((m) => ({ type: m.attachment.endsWith('png') ? 'image' : 'pdf', name: m.attachment })) }
  const panel = (
    <div className="side-panel" ref={ref} role="dialog" aria-label={titles[kind]}>
      <div className="sp-head"><h3>{titles[kind]}{kind === 'shortcuts' && <span className="t-xs muted">⌘ ?</span>}</h3><button className="icon-btn" onClick={onClose} aria-label="Close"><X size={16} /></button></div>
      <div className="sp-body">
        {kind === 'details' && (<>
          <div className="sp-sec" style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Avatar id={ticket.contactId} size={40} />
            <span><p className="medium row" style={{ gap: 6 }}>{contact?.name || ticket.guest?.name}{contact?.vip && <Vip />}</p><p className="t-xs muted">#{ticket.id}</p></span>
          </div>
          <div className="sp-sec">
            <h4>Channel</h4>
            {contact ? (<>
              <a className="row link-blue t-xs" style={{ gap: 6 }} href="#" onClick={(e) => e.preventDefault()}><ChannelIcon channel="gmail" />{contact.email}</a>
              <a className="row link-blue t-xs" style={{ gap: 6 }} href="#" onClick={(e) => e.preventDefault()}><ChannelIcon channel="whatsapp" />{contact.phone}</a>
            </>) : <p className="t-xs muted">{ticket.guest?.name}</p>}
          </div>
          <div className="sp-sec"><h4>User Assigned</h4><AvatarStack ids={ticket.assignees.length ? ticket.assignees : ['nadia']} /></div>
          <div className="sp-sec"><h4>Tags <button className="link-blue t-sm medium row" style={{ gap: 4 }} onClick={() => toast('Tag added: Refund')}><Plus size={16} />Add</button></h4><div className="row" style={{ gap: 8 }}><TagBadge>{ticket.tag}</TagBadge><span className="badge b-indigo">{ticket.status}</span></div></div>
        </>)}
        {kind === 'files' && (<>
          {Object.entries(files).map(([day, list]) => (
            <div key={day} className="sp-sec">
              <p className="t-xs muted" style={{ textTransform: 'capitalize' }}>{day}</p>
              {list.length === 0 && <p className="t-xs muted">No files shared yet.</p>}
              {list.map((f, i) => {
                const a = f.type === 'article' && ARTICLES.find((x) => x.id === f.id)
                return a
                  ? <button key={i} className="card-item" onClick={() => onOpenArticle(a.id)}><Book size={20} className="lead" /><span><p>{a.title}</p><p className="t-xs muted">{articleUrl(a)}</p></span></button>
                  : <button key={i} className="card-item" onClick={() => toast('Preview is not available for demo files')}>{f.type === 'image' ? <Image size={20} className="lead" /> : <FileText size={20} className="lead" />}<p>{f.name}</p></button>
              })}
            </div>
          ))}
        </>)}
        {kind === 'apps' && (<>
          <div style={{ padding: 12 }}><div className="input"><Search size={16} className="muted" /><input placeholder="Search apps" value={q} onChange={(e) => setQ(e.target.value)} /></div></div>
          {APPS.filter((a) => a.name.toLowerCase().includes(q.toLowerCase())).map((a) => {
            const I = APP_ICON[a.icon]
            return (
              <div key={a.name} className="app-row">
                <span className="app-ico" style={{ background: a.color }}><I size={13} strokeWidth={2.5} /></span>
                <span className="grow"><p className="medium">{a.name}</p><p className="t-xs muted">Active</p></span>
                <button className="icon-btn sm" aria-label={`${a.name} options`} onClick={() => toast(`${a.name} opened (demo)`)}><Ellipsis size={16} /></button>
              </div>
            )
          })}
        </>)}
        {kind === 'kb' && (
          <div className="sp-sec" style={{ borderBottom: 0 }}>
            <div className="input"><Search size={16} className="muted" /><input placeholder="Search articles" value={q} onChange={(e) => setQ(e.target.value)} /></div>
            {arts.map((a) => <button key={a.id} className="card-item" onClick={() => onOpenArticle(a.id)}><Book size={20} className="lead" /><span><p>{a.title}</p><p className="t-xs muted">{articleUrl(a)}</p></span></button>)}
            <button className="btn btn-outline" style={{ boxShadow: 'none', border: 0 }} onClick={() => toast('Article editor is not part of this demo')}><Plus size={16} />Add Knowledge Base</button>
          </div>
        )}
        {kind === 'shortcuts' && (
          <div className="sp-sec" style={{ borderBottom: 0 }}>
            <div className="input"><Search size={16} className="muted" /><input placeholder="Search shortcuts" value={q} onChange={(e) => setQ(e.target.value)} /></div>
            {SHORTCUTS.map((g) => {
              const items = g.items.filter(([l]) => l.toLowerCase().includes(q.toLowerCase()))
              if (!items.length) return null
              return <div key={g.group}><h4 style={{ margin: '8px 0 4px' }}>{g.group}</h4>{items.map(([l, k]) => <div key={l} className="sc-row"><span>{l}</span><kbd>{k}</kbd></div>)}</div>
            })}
          </div>
        )}
      </div>
    </div>
  )
  return phone ? <><div className="sheet-scrim" />{panel}</> : panel
}
