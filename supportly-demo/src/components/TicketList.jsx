import { useState } from 'react'
import { Search, Plus, Timer, X, Inbox } from 'lucide-react'
import { IconLayoutSidebarRightExpand, IconSelect, IconFilter, IconArrowsSort } from '@tabler/icons-react'
import { Avatar, ChannelIcon, PriorityBadge, TagBadge, Vip, useOutside } from './ui'
import { FOLDERS } from '../data/seed'

/** Middle column: the list of tickets in the selected folder. */
export default function TicketList({ tickets, contacts, folder, activeId, onOpen, onCreate, onHide, toast }) {
  const [q, setQ] = useState('')
  const [searching, setSearching] = useState(false)
  const [filter, setFilter] = useState('all')
  const [sortNew, setSortNew] = useState(true)
  const [menu, setMenu] = useState(null)
  const ref = useOutside(!!menu, () => setMenu(null))
  const title = FOLDERS.find((f) => f.id === folder)?.label

  let rows = tickets.filter((t) => t.folder.includes(folder))
  if (filter !== 'all') rows = rows.filter((t) => t.priority === filter || t.channel === filter)
  if (q) {
    const s = q.toLowerCase()
    rows = rows.filter((t) => {
      const c = contacts.find((x) => x.id === t.contactId)
      return [t.id, c?.name, t.messages[0]?.text, t.tag].join(' ').toLowerCase().includes(s)
    })
  }
  if (!sortNew) rows = [...rows].reverse()

  return (
    <section className="tlist" aria-label="Tickets">
      <div className="tlist-head">
        <div className="tlist-head-inner">
          <h1>{title}</h1>
          <button className="icon-btn tip" data-tip="Search" aria-label="Search tickets" onClick={() => setSearching((s) => !s)}><Search size={20} strokeWidth={1.75} /></button>
          <button className="icon-btn tip d-only" data-tip="Hide list" aria-label="Hide ticket list" onClick={onHide}><IconLayoutSidebarRightExpand size={20} stroke={1.75} /></button>
        </div>
      </div>
      {searching && (
        <div style={{ padding: '8px 12px 0' }}>
          <div className="input"><Search size={16} className="muted" /><input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, ticket ID or message" />{q && <button className="icon-btn sm" onClick={() => setQ('')} aria-label="Clear"><X size={14} /></button>}</div>
        </div>
      )}
      <div className="tlist-filter" ref={ref} style={{ position: 'relative' }}>
        <div className="grp">
          <button className="tool-btn tip" data-tip="Select" aria-label="Select" onClick={() => toast('Bulk select is available in Contacts')}><IconSelect size={16} stroke={1.75} /></button>
          <button className={`tool-btn tip ${filter !== 'all' ? 'on' : ''}`} data-tip="Filter" aria-label="Filter" onClick={() => setMenu(menu === 'filter' ? null : 'filter')}><IconFilter size={16} stroke={1.75} /></button>
          <button className="tool-btn tip" data-tip={sortNew ? 'Newest first' : 'Oldest first'} aria-label="Sort" onClick={() => setSortNew((s) => !s)}><IconArrowsSort size={16} stroke={1.75} /></button>
          <button className="tool-btn m-only" aria-label="Search" onClick={() => setSearching((s) => !s)}><Search size={16} /></button>
        </div>
        <button className="btn btn-teal btn-sq tip" data-tip="New ticket" aria-label="Create new ticket" onClick={onCreate}><Plus size={16} /></button>
        {menu === 'filter' && (
          <div className="pop menu-pop" style={{ top: 46, left: 54 }}>
            {[['all', 'All tickets'], ['Urgent', 'Urgent'], ['Medium', 'Medium'], ['Low', 'Low'], ['gmail', 'Gmail'], ['whatsapp', 'WhatsApp'], ['instagram', 'Instagram']].map(([v, l]) => (
              <button key={v} className="menu-item" onClick={() => { setFilter(v); setMenu(null) }}>{l}{filter === v && <kbd>✓</kbd>}</button>
            ))}
          </div>
        )}
      </div>
      <div className="tlist-rows">
        {rows.length === 0 && (
          <div className="empty"><span className="ico"><Inbox size={20} /></span><p>No tickets here yet.</p></div>
        )}
        {rows.map((t) => {
          const c = contacts.find((x) => x.id === t.contactId)
          const name = c?.name || t.guest?.name
          const last = t.messages.find((m) => !m.kind && m.from !== 'nadia') || t.messages.find((m) => !m.kind)
          return (
            <button key={t.id} className={`chat-row ${activeId === t.id ? 'active' : ''} ${t.unread && activeId !== t.id ? 'unread' : ''}`} onClick={() => onOpen(t.id)}>
              <div className="cr-head">
                <Avatar id={t.contactId} size={32} />
                <div className="grow">
                  <p className="medium ellipsis">{name}</p>
                  <p className="t-xs medium muted">#{t.id}</p>
                </div>
                {t.timer && <span className={`timer ${t.id === 'SPT-153' || t.id === 'SPT-154' ? 'warn' : ''}`}><Timer size={16} />{t.timer}</span>}
              </div>
              <div className="cr-snippet">
                <p className="ellipsis">{last?.voice ? 'Voice message' : last?.text}</p>
                {t.unread > 0 && activeId !== t.id && <span className="unread-dot">{t.unread}</span>}
              </div>
              <div className="cr-ind">
                <PriorityBadge p={t.priority} />
                <TagBadge>{t.tag}</TagBadge>
                <span className="grow row" style={{ justifyContent: 'flex-end', gap: 8 }}>
                  <span className="t-xs medium muted">{t.age}</span>
                  {t.vip && <Vip />}
                  <ChannelIcon channel={t.channel} />
                </span>
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}
