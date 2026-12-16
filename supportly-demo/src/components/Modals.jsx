import { useEffect, useState } from 'react'
import { X, ChevronDown, ChevronRight, Search, Plus, Calendar } from 'lucide-react'
import { Avatar, ChannelIcon, channelLabel, Check, useOutside } from './ui'
import { TEAMS, PEOPLE } from '../data/seed'

export function Modal({ title, onClose, children, footer, size = 'md' }) {
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', k)
    return () => document.removeEventListener('keydown', k)
  }, [onClose])
  return (
    <div className="overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className={`modal ${size}`} role="dialog" aria-modal="true" aria-label={title}>
        <div className="modal-head"><h2>{title}</h2><button className="icon-btn" onClick={onClose} aria-label="Close"><X size={16} /></button></div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-foot">{footer}</div>}
      </div>
    </div>
  )
}

export function Drawer({ onClose, children, wide, label }) {
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', k)
    return () => document.removeEventListener('keydown', k)
  }, [onClose])
  return (
    <div className="overlay drawer-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className={`drawer ${wide ? 'wide' : ''}`} role="dialog" aria-modal="true" aria-label={label}>{children}</div>
    </div>
  )
}

function Select({ value, options, onChange, render }) {
  const [open, setOpen] = useState(false)
  const ref = useOutside(open, () => setOpen(false))
  const cur = options.find((o) => o.value === value)
  return (
    <div className="dd" ref={ref}>
      <button type="button" className="select" onClick={() => setOpen(!open)} aria-haspopup="listbox">
        <span className="row ellipsis" style={{ gap: 8 }}>{cur ? (render ? render(cur) : cur.label) : <span className="muted">Select</span>}</span><ChevronDown size={16} className="muted" />
      </button>
      {open && (
        <div className="pop menu-pop" style={{ top: 40, left: 0, right: 0, maxHeight: 240, overflowY: 'auto' }} role="listbox">
          {options.map((o) => (
            <button type="button" key={o.value} className="menu-item" onClick={() => { onChange(o.value); setOpen(false) }}>
              {render ? render(o) : o.label}{o.value === value && <kbd>✓</kbd>}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

const PRIOS = ['Urgent', 'Medium', 'Low'].map((p) => ({ value: p, label: p }))
const TAGS = ['Cancellation', 'Double Charge', 'E-Ticket', 'Bookings', 'Travel Documents'].map((p) => ({ value: p, label: p }))
const CHANNELS = ['gmail', 'whatsapp', 'instagram'].map((c) => ({ value: c, label: channelLabel(c) }))

/* ---------------- Create ticket ---------------- */
export function CreateTicket({ contacts, initialContact, onClose, onCreate }) {
  const visible = contacts.filter((c) => !c.removed)
  const [f, setF] = useState({ contactId: initialContact || 'olivia', channel: 'gmail', tag: 'Bookings', priority: 'Medium', subject: 'Schedule change on your upcoming flight', text: 'Hi there, we noticed a schedule change on your upcoming flight. Please reply to this email and we will help you choose a new flight or request a refund.' })
  const [err, setErr] = useState(false)
  const set = (k) => (v) => setF((s) => ({ ...s, [k]: v?.target ? v.target.value : v }))
  const submit = () => { if (!f.text.trim()) return setErr(true); onCreate(f) }
  return (
    <Modal title="Create New Ticket" onClose={onClose} size="md"
      footer={<><button className="btn btn-outline lg" onClick={onClose}>Cancel</button><button className="btn btn-teal lg" onClick={submit}>Create Ticket</button></>}>
      <div className="grid-2">
        <div className="field"><label>Customer</label>
          <Select value={f.contactId} onChange={set('contactId')} options={visible.map((c) => ({ value: c.id, label: c.name }))} render={(o) => <><Avatar id={o.value} size={24} />{o.label}</>} />
        </div>
        <div className="field"><label>Channel</label>
          <Select value={f.channel} onChange={set('channel')} options={CHANNELS} render={(o) => <><ChannelIcon channel={o.value} />{o.label}</>} />
        </div>
        <div className="field"><label>Category</label><Select value={f.tag} onChange={set('tag')} options={TAGS} /></div>
        <div className="field"><label>Priority</label><Select value={f.priority} onChange={set('priority')} options={PRIOS} /></div>
      </div>
      {f.channel === 'gmail' && <div className="field"><label htmlFor="ct-sub">Subject</label><input id="ct-sub" className="input" value={f.subject} onChange={set('subject')} /></div>}
      <div className="field"><label htmlFor="ct-msg">Message</label>
        <textarea id="ct-msg" className="textarea" rows={5} value={f.text} onChange={(e) => { setErr(false); set('text')(e) }} />
        {err && <span className="err">Write a message for the customer.</span>}
      </div>
    </Modal>
  )
}

/* ---------------- Add task ---------------- */
function AssignPicker({ value, onChange }) {
  const [open, setOpen] = useState(false)
  const [exp, setExp] = useState({ 'Reservations Team': true })
  const [q, setQ] = useState('')
  const ref = useOutside(open, () => setOpen(false))
  const toggle = (k) => onChange(value.includes(k) ? value.filter((x) => x !== k) : [...value, k])
  const label = (k) => k.startsWith('team:') ? k.slice(5) : PEOPLE[k]
  return (
    <div className="dd" ref={ref}>
      <button type="button" className="select tags-input" onClick={() => setOpen(!open)}>
        <span className="row" style={{ gap: 6, flexWrap: 'wrap' }}>
          {value.length === 0 && <span className="muted">Select teammates or teams</span>}
          {value.map((k) => <span key={k} className="tag-chip">{!k.startsWith('team:') && <Avatar id={k} size={24} />}{label(k)}</span>)}
        </span>
        <ChevronDown size={16} className="muted" />
      </button>
      {open && (
        <div className="pop" style={{ top: 'calc(100% + 4px)', left: 0, right: 0, padding: 8, maxHeight: 300, overflowY: 'auto' }}>
          <div className="pop-search" style={{ margin: '0 0 6px' }}><Search size={16} className="muted" /><input placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} autoFocus /></div>
          {TEAMS.filter((t) => t.name.toLowerCase().includes(q.toLowerCase()) || t.members.some((m) => PEOPLE[m].toLowerCase().includes(q.toLowerCase()))).map((t) => (
            <div key={t.name}>
              <div className="menu-item" style={{ cursor: 'default' }}>
                <button type="button" aria-label={exp[t.name] ? 'Collapse' : 'Expand'} onClick={() => setExp({ ...exp, [t.name]: !exp[t.name] })} className="icon-btn sm">{exp[t.name] ? <ChevronDown size={14} /> : <ChevronRight size={14} />}</button>
                <Check on={value.includes('team:' + t.name)} onChange={() => toggle('team:' + t.name)} label={t.name} />
                <span className="grow">{t.name}</span><span className="t-xs muted">{t.members.length}</span>
              </div>
              {exp[t.name] && t.members.map((m) => (
                <label key={m} className="menu-item" style={{ paddingLeft: 44 }}>
                  <Check on={value.includes(m)} onChange={() => toggle(m)} label={PEOPLE[m]} />
                  <Avatar id={m} size={24} />{PEOPLE[m]}
                </label>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export function AddTask({ onClose, onCreate }) {
  const [f, setF] = useState({ name: 'Confirm refund with airline', desc: 'Contact the airline to confirm the refund for booking #VY-48291 ($640), then update Olivia once the refund is approved.', assign: ['nadia'], due: '2026-02-20', priority: 'Medium', status: 'To Do' })
  const [err, setErr] = useState(false)
  const set = (k) => (v) => setF((s) => ({ ...s, [k]: v?.target ? v.target.value : v }))
  const submit = () => {
    if (!f.name.trim()) return setErr(true)
    const d = new Date(f.due + 'T00:00:00')
    const due = isNaN(d) ? 'No date' : d.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
    const team = f.assign.find((a) => a.startsWith('team:'))
    const assignee = team ? { team: team.slice(5) } : f.assign.length > 1 ? { group: true } : { person: f.assign[0] || 'nadia' }
    onCreate({ id: 't' + Date.now(), name: f.name.trim(), assignee, due, status: f.status, priority: f.priority === 'Urgent' ? 'High' : f.priority })
  }
  return (
    <Modal title="Create Task" onClose={onClose} size="md"
      footer={<><button className="btn btn-outline lg" onClick={onClose}>Cancel</button><button className="btn btn-teal lg" onClick={submit}>Create Task</button></>}>
      <div className="field"><label htmlFor="tk-name">Task Name</label><input id="tk-name" className="input" value={f.name} onChange={(e) => { setErr(false); set('name')(e) }} autoFocus />{err && <span className="err">Give the task a name.</span>}</div>
      <div className="field"><label htmlFor="tk-desc">Description</label><textarea id="tk-desc" className="textarea" rows={3} value={f.desc} onChange={set('desc')} /></div>
      <div className="field"><label>Assign To</label><AssignPicker value={f.assign} onChange={set('assign')} /></div>
      <div className="grid-2">
        <div className="field"><label htmlFor="tk-due">Due Date</label><label className="input" htmlFor="tk-due"><Calendar size={16} className="muted" /><input id="tk-due" type="date" value={f.due} onChange={set('due')} /></label></div>
        <div className="field"><label>Priority</label><Select value={f.priority} onChange={set('priority')} options={['High', 'Medium', 'Low'].map((p) => ({ value: p, label: p }))} /></div>
      </div>
      <div className="field"><label>Status</label><Select value={f.status} onChange={set('status')} options={['To Do', 'In Progress', 'Done'].map((p) => ({ value: p, label: p }))} /></div>
    </Modal>
  )
}

/* ---------------- Create contact ---------------- */
export function CreateContact({ onClose, onCreate }) {
  const [f, setF] = useState({ name: '', email: '', phone: '', instagram: '', tags: ['New Customer'] })
  const [tag, setTag] = useState('')
  const [err, setErr] = useState({})
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }))
  const submit = () => {
    const e = {}
    if (!f.name.trim()) e.name = 'Name is required.'
    if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Enter a valid email.'
    setErr(e)
    if (Object.keys(e).length) return
    onCreate(f)
  }
  return (
    <Drawer onClose={onClose} label="Create Contact">
      <div className="modal-head"><h2>Create Contact</h2><button className="icon-btn" onClick={onClose} aria-label="Close"><X size={16} /></button></div>
      <div className="modal-body" style={{ flex: 1 }}>
        <div className="field"><label htmlFor="cc-name">Full Name</label><input id="cc-name" className="input" placeholder="e.g. Hana Sato" value={f.name} onChange={set('name')} autoFocus />{err.name && <span className="err">{err.name}</span>}</div>
        <div className="field"><label htmlFor="cc-email">Email</label><input id="cc-email" className="input" placeholder="name@mail.com" value={f.email} onChange={set('email')} />{err.email && <span className="err">{err.email}</span>}</div>
        <div className="field"><label htmlFor="cc-phone">Phone Number</label><input id="cc-phone" className="input" placeholder="+62 812 0000 0000" value={f.phone} onChange={set('phone')} /></div>
        <div className="field"><label htmlFor="cc-ig">Instagram</label><input id="cc-ig" className="input" placeholder="@username" value={f.instagram} onChange={set('instagram')} /></div>
        <div className="field"><label htmlFor="cc-tag">Tags</label>
          <div className="input tags-input">
            {f.tags.map((t) => <span key={t} className="tag-chip">{t}<button aria-label={`Remove ${t}`} onClick={() => setF({ ...f, tags: f.tags.filter((x) => x !== t) })}><X size={12} /></button></span>)}
            <input id="cc-tag" placeholder="Add a tag and press Enter" value={tag} onChange={(e) => setTag(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && tag.trim()) { e.preventDefault(); setF({ ...f, tags: [...new Set([...f.tags, tag.trim()])] }); setTag('') } }} />
          </div>
        </div>
      </div>
      <div className="modal-foot"><button className="btn btn-outline lg" onClick={onClose}>Cancel</button><button className="btn btn-teal lg" onClick={submit}><Plus size={16} />Create Contact</button></div>
    </Drawer>
  )
}
