import { useMemo, useState } from 'react'
import { Search, ChevronDown, ArrowUpDown, Ellipsis, Upload, UserPlus, Import, Calendar, MessageSquare, Merge, Trash2, X, ChevronUp, Mail, Phone, FileText, Image, Users } from 'lucide-react'
import { IconBrandInstagram } from '@tabler/icons-react'
import { Avatar, ChannelIcon, channelLabel, Check, RespBadge, Vip, PriorityBadge, useOutside, useMedia } from './ui'
import { Drawer } from './Modals'

const RESP_TAGS = ['Slow Response', 'Fast Response', 'No Response']

function Dropdown({ label, value, options, onChange }) {
  const [open, setOpen] = useState(false)
  const ref = useOutside(open, () => setOpen(false))
  return (
    <div className="dd" ref={ref}>
      <button className="select" onClick={() => setOpen(!open)}><span className="ellipsis">{value === 'all' ? label : options.find((o) => o[0] === value)?.[1]}</span><ChevronDown size={16} className="muted" /></button>
      {open && (
        <div className="pop menu-pop" style={{ top: 40, left: 0, right: 0 }}>
          {[['all', label], ...options].map(([v, l]) => <button key={v} className="menu-item" onClick={() => { onChange(v); setOpen(false) }}>{l}{value === v && <kbd>✓</kbd>}</button>)}
        </div>
      )}
    </div>
  )
}

/** All Contacts table, with filters, row menu, bulk actions and a detail drawer. */
export default function Contacts({ contacts, tickets, view, onCreate, onDelete, onMessage, onOpenTicket, toast }) {
  const [q, setQ] = useState('')
  const [ch, setCh] = useState('all')
  const [tag, setTag] = useState('all')
  const [sel, setSel] = useState([])
  const [sort, setSort] = useState({ key: null, dir: 1 })
  const [rowMenu, setRowMenu] = useState(null)
  const [createMenu, setCreateMenu] = useState(false)
  const [detail, setDetail] = useState(null)
  const menuRef = useOutside(!!rowMenu, () => setRowMenu(null))
  const cmRef = useOutside(createMenu, () => setCreateMenu(false))

  let rows = contacts.filter((c) => !c.hidden)
  if (view === 'private') rows = rows.filter((c) => c.vip)
  if (view === 'auto') rows = rows.filter((c) => c.channels.includes('whatsapp'))
  if (ch !== 'all') rows = rows.filter((c) => c.channels.includes(ch))
  if (tag !== 'all') rows = rows.filter((c) => c.tag === tag)
  if (q) rows = rows.filter((c) => [c.name, c.email, c.phone].join(' ').toLowerCase().includes(q.toLowerCase()))
  if (sort.key) rows = [...rows].sort((a, b) => String(a[sort.key]).localeCompare(String(b[sort.key])) * sort.dir)

  const sortBy = (key) => setSort((s) => ({ key, dir: s.key === key ? -s.dir : 1 }))
  const toggle = (id) => setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))
  const allOn = rows.length > 0 && rows.every((r) => sel.includes(r.id))
  const titles = { all: 'All Contacts', private: 'Private Contacts', shared: 'Shared Contacts', auto: 'Auto-Created Contacts' }
  const Th = ({ k, children }) => <th><button className="th-sort" onClick={() => sortBy(k)}>{children}<ArrowUpDown size={16} /></button></th>

  return (
    <div className="page">
      <div className="page-head">
        <div><h1>{titles[view]}</h1><p className="muted d-only">View and manage all your customers.</p></div>
        <div className="row" style={{ gap: 12 }} ref={cmRef}>
          <button className="btn btn-outline" onClick={() => toast('contacts.csv exported (demo)')}><Upload size={16} /><span className="lbl">Export</span></button>
          <div style={{ position: 'relative' }}>
            <button className="btn btn-teal" onClick={() => setCreateMenu(!createMenu)} aria-haspopup="menu">Create Contact<ChevronDown size={16} /></button>
            {createMenu && (
              <div className="pop menu-pop" style={{ top: 40, right: 0, width: 160 }}>
                <button className="menu-item" onClick={() => { setCreateMenu(false); onCreate() }}><UserPlus size={16} />Create</button>
                <button className="menu-item" onClick={() => { setCreateMenu(false); toast('Import is not part of this demo') }}><Import size={16} />Import</button>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="page-body">
        <div className="toolbar">
          <div className="input"><Search size={16} className="muted" /><input placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search contacts" /></div>
          <Dropdown label="All Channels" value={ch} onChange={setCh} options={['gmail', 'whatsapp', 'instagram'].map((c) => [c, channelLabel(c)])} />
          <Dropdown label="All Tags" value={tag} onChange={setTag} options={RESP_TAGS.map((t) => [t, t])} />
          <button className="select d-only" style={{ width: 160 }} onClick={() => toast('Date filter is fixed in this demo')}>Feb 21, 2026<Calendar size={16} className="muted" /></button>
        </div>
        <div className="table-card contacts" ref={menuRef}>
          {sel.length > 0 && (
            <div className="bulk-bar">
              <span className="medium">{sel.length} selected</span>
              <span className="grow" />
              <button className="btn btn-outline" onClick={() => { onMessage(sel[0]); setSel([]) }}><MessageSquare size={16} />Message</button>
              <button className="btn btn-outline" disabled={sel.length < 2} style={{ opacity: sel.length < 2 ? .5 : 1 }} onClick={() => { toast(`${sel.length} contacts merged`); setSel([]) }}><Merge size={16} />Merge</button>
              <button className="btn btn-danger-outline" onClick={() => { onDelete(sel); setSel([]) }}><Trash2 size={16} />Delete</button>
              <button className="icon-btn" aria-label="Clear selection" onClick={() => setSel([])}><X size={16} /></button>
            </div>
          )}
          <table>
            <thead><tr>
              <th style={{ width: 40 }}><Check on={allOn} onChange={(v) => setSel(v ? rows.map((r) => r.id) : [])} label="Select all" /></th>
              <Th k="name">Name</Th><Th k="email">Email</Th><Th k="phone">Phone Number</Th><Th k="created">Date Created</Th>
              <th>Tags</th><Th k="updated">Last Updated</Th><th style={{ width: 48 }} />
            </tr></thead>
            <tbody>
              {rows.length === 0 && <tr><td colSpan={8} className="muted" style={{ textAlign: 'center', height: 120 }}>No contacts match your filters.</td></tr>}
              {rows.map((c) => (
                <tr key={c.id} className={sel.includes(c.id) ? 'sel' : ''} onClick={() => setDetail(c.id)}>
                  <td><Check on={sel.includes(c.id)} onChange={() => toggle(c.id)} label={c.name} /></td>
                  <td><span className="row" style={{ gap: 8 }}><Avatar id={c.id} size={32} /><span>{c.name}</span>{c.vip && <Vip />}</span></td>
                  <td><a className="link-blue" href="#" onClick={(e) => e.preventDefault()}>{c.email}</a></td>
                  <td><a className="link-blue" href="#" onClick={(e) => e.preventDefault()}>{c.phone}</a></td>
                  <td>{c.created}</td>
                  <td><RespBadge t={c.tag} /></td>
                  <td>{c.updated}</td>
                  <td style={{ position: 'relative' }}>
                    <button className="icon-btn" aria-label={`Options for ${c.name}`} onClick={(e) => { e.stopPropagation(); setRowMenu(rowMenu === c.id ? null : c.id) }}><Ellipsis size={16} /></button>
                    {rowMenu === c.id && (
                      <div className="pop menu-pop" style={{ top: 40, right: 8 }} onClick={(e) => e.stopPropagation()}>
                        <button className="menu-item" onClick={() => { setRowMenu(null); onMessage(c.id) }}><MessageSquare size={16} />Message</button>
                        <button className="menu-item" onClick={() => { setRowMenu(null); setDetail(c.id) }}><Users size={16} />View details</button>
                        <div className="menu-sep" />
                        <button className="menu-item danger" onClick={() => { setRowMenu(null); onDelete([c.id]) }}><Trash2 size={16} />Delete</button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="contact-cards">
            {rows.map((c) => (
              <button key={c.id} className="c-card" onClick={() => setDetail(c.id)}>
                <Avatar id={c.id} size={40} />
                <span className="grow"><p className="medium row" style={{ gap: 6 }}>{c.name}{c.vip && <Vip />}</p><p className="t-xs muted ellipsis">{c.email}</p></span>
                <RespBadge t={c.tag} />
              </button>
            ))}
            {rows.length === 0 && <p className="muted" style={{ padding: 24, textAlign: 'center' }}>No contacts match your filters.</p>}
          </div>
        </div>
      </div>
      {detail && <ContactDetail id={detail} list={rows} contacts={contacts} tickets={tickets} onNav={setDetail} onClose={() => setDetail(null)} onMessage={onMessage} onOpenTicket={onOpenTicket} toast={toast} />}
    </div>
  )
}

function ContactDetail({ id, list, contacts, tickets, onNav, onClose, onMessage, onOpenTicket, toast }) {
  const c = contacts.find((x) => x.id === id)
  const idx = list.findIndex((x) => x.id === id)
  const [tab, setTab] = useState('tickets')
  if (!c) return null
  const own = tickets.filter((t) => t.contactId === id)
  const history = own.flatMap((t) => t.history || [{ id: t.id, problem: t.tag, priority: t.priority, assignee: 'nadia', date: 'Feb 21, 2026', state: t.status === 'Resolved' ? 'Closed' : 'Open' }])
  const go = (d) => { if (idx < 0) return; onNav(list[(idx + d + list.length) % list.length].id) }
  return (
    <Drawer onClose={onClose} wide label={`${c.name} details`}>
      <div className="modal-head">
        <div className="row" style={{ gap: 8 }}>
          <button className="tool-btn" aria-label="Previous contact" onClick={() => go(-1)}><ChevronUp size={16} /></button>
          <button className="tool-btn" aria-label="Next contact" onClick={() => go(1)}><ChevronDown size={16} /></button>
          <span className="t-xs muted">{idx + 1} of {list.length}</span>
        </div>
        <button className="icon-btn" onClick={onClose} aria-label="Close"><X size={16} /></button>
      </div>
      <div className="modal-body" style={{ flex: 1, padding: 0 }}>
        <div className="row" style={{ gap: 16, padding: 24, borderBottom: '1px solid var(--border)', flexWrap: 'wrap' }}>
          <Avatar id={c.id} size={56} />
          <div className="grow">
            <p className="row semibold" style={{ gap: 8, fontSize: 18, lineHeight: '28px' }}>{c.name}{c.vip && <Vip />}</p>
            <p className="t-xs muted">Customer since {c.created}</p>
          </div>
          <button className="btn btn-teal" onClick={() => onMessage(c.id)}><MessageSquare size={16} />Message</button>
        </div>
        <div className="tabs-wrap" style={{ padding: '12px 24px' }}>
          <div className="tabs">
            {[['tickets', 'Ticket History'], ['info', 'Contact Info'], ['files', 'Files'], ['notes', 'Notes']].map(([k, l]) => (
              <button key={k} className={`tab ${tab === k ? 'active' : ''}`} style={{ minWidth: 0 }} onClick={() => setTab(k)}>{l}</button>
            ))}
          </div>
        </div>
        <div style={{ padding: '0 24px 24px' }}>
          {tab === 'tickets' && (
            <div className="table-card" style={{ overflowX: 'auto' }}>
              <table>
                <thead><tr><th>Ticket</th><th>Problem</th><th>Priority</th><th>Date</th><th>Status</th></tr></thead>
                <tbody>
                  {history.length === 0 && <tr><td colSpan={5} className="muted">No tickets yet.</td></tr>}
                  {history.map((h) => (
                    <tr key={h.id} onClick={() => { if (tickets.some((t) => t.id === h.id)) onOpenTicket(h.id); else toast('This ticket is archived') }}>
                      <td className="medium">#{h.id}</td><td>{h.problem}</td><td><PriorityBadge p={h.priority === 'High' ? 'Urgent' : h.priority} /></td><td>{h.date}</td>
                      <td><span className={`badge sm ${h.state === 'Open' ? 'b-blue' : 'b-gray'}`}>{h.state}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {tab === 'info' && (
            <div className="table-card">
              {[[Mail, 'Email', c.email], [Phone, 'Phone', c.phone], [IconBrandInstagram, 'Instagram', c.instagram]].map(([I, l, v]) => (
                <div key={l} className="row" style={{ gap: 12, padding: '12px 16px', borderBottom: '1px solid var(--border)' }}><I size={16} className="muted" /><span className="muted" style={{ width: 90 }}>{l}</span><span className="link-blue">{v || '-'}</span></div>
              ))}
              <div className="row" style={{ gap: 12, padding: '12px 16px', flexWrap: 'wrap' }}><span className="muted" style={{ width: 118 }}>Channels</span>{c.channels.map((x) => <span key={x} className="chip"><ChannelIcon channel={x} />{channelLabel(x)}</span>)}</div>
            </div>
          )}
          {tab === 'files' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {(c.id === 'olivia' ? [['pdf', 'eticket_VY48291.pdf'], ['pdf', 'booking_receipt_VY48291.pdf'], ['img', 'cancellation_notice.png']] : []).map(([t, n]) => (
                <button key={n} className="card-item" onClick={() => toast('Preview is not available for demo files')}>{t === 'img' ? <Image size={20} className="lead" /> : <FileText size={20} className="lead" />}<p>{n}</p></button>
              ))}
              {c.id !== 'olivia' && <p className="muted">No files shared yet.</p>}
            </div>
          )}
          {tab === 'notes' && <p className="muted">{c.id === 'olivia' ? 'VIP traveller. Prefers email updates and window seats.' : 'No notes for this contact yet.'}</p>}
        </div>
      </div>
    </Drawer>
  )
}
