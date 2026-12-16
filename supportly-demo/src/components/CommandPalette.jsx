import { useEffect, useMemo, useRef, useState } from 'react'
import { Search, TicketSlash, ContactRound, Book, Plus, ClipboardCheck, UserPlus, PanelRight, Keyboard, CircleCheck, Bell } from 'lucide-react'

/** ⌘K palette. Arrow keys move, Enter runs, Esc closes. */
export default function CommandPalette({ tickets, contacts, onClose, run }) {
  const [q, setQ] = useState('')
  const [i, setI] = useState(0)
  const input = useRef(null)
  useEffect(() => { input.current?.focus() }, [])

  const groups = useMemo(() => {
    const acts = [
      { id: 'new-ticket', label: 'Create new ticket', icon: Plus, k: 'N' },
      { id: 'add-task', label: 'Add task to current ticket', icon: ClipboardCheck, k: 'T' },
      { id: 'resolve', label: 'Resolve current ticket', icon: CircleCheck, k: 'R' },
      { id: 'new-contact', label: 'Create contact', icon: UserPlus, k: 'C' },
      { id: 'panel', label: 'Toggle ticket details', icon: PanelRight, k: '.' },
      { id: 'shortcuts', label: 'Show keyboard shortcuts', icon: Keyboard, k: '?' },
    ]
    const nav = [
      { id: 'go:tickets', label: 'Go to Tickets', icon: TicketSlash, k: '1' },
      { id: 'go:notification', label: 'Go to Notification', icon: Bell, k: '2' },
      { id: 'go:kb', label: 'Go to Knowledge Base', icon: Book, k: '3' },
      { id: 'go:contacts', label: 'Go to Contacts', icon: ContactRound, k: '4' },
    ]
    const tk = tickets.map((t) => {
      const c = contacts.find((x) => x.id === t.contactId)
      return { id: 'ticket:' + t.id, label: `#${t.id} · ${c?.name || t.guest?.name} · ${t.tag}`, icon: TicketSlash }
    })
    const f = (l) => l.filter((x) => x.label.toLowerCase().includes(q.toLowerCase()))
    return [['Actions', f(acts)], ['Navigation', f(nav)], ['Tickets', q ? f(tk) : f(tk).slice(0, 4)]].filter(([, l]) => l.length)
  }, [q, tickets, contacts])
  const flat = groups.flatMap(([, l]) => l)
  useEffect(() => { setI(0) }, [q])

  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setI((x) => Math.min(x + 1, flat.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setI((x) => Math.max(x - 1, 0)) }
    else if (e.key === 'Enter' && flat[i]) { e.preventDefault(); run(flat[i].id) }
    else if (e.key === 'Escape') onClose()
  }
  useEffect(() => { document.querySelector('.cmd-item.active')?.scrollIntoView({ block: 'nearest' }) }, [i])

  let n = -1
  return (
    <div className="overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="modal cmd" role="dialog" aria-modal="true" aria-label="Command Action">
        <div className="pop-search" style={{ margin: 12 }}>
          <Search size={16} className="muted" />
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey} placeholder="Type a command or search…" aria-label="Command" />
        </div>
        <div className="cmd-list" role="listbox">
          {groups.length === 0 && <p className="muted" style={{ padding: 16, textAlign: 'center' }}>No results for “{q}”.</p>}
          {groups.map(([g, list]) => (
            <div key={g}>
              <p className="cmd-group">{g}</p>
              {list.map((it) => {
                n += 1
                const me = n
                const I = it.icon
                return (
                  <button key={it.id} role="option" aria-selected={i === me} className={`cmd-item ${i === me ? 'active' : ''}`} onMouseMove={() => setI(me)} onClick={() => run(it.id)}>
                    <I size={16} /><span className="ellipsis">{it.label}</span>{it.k && <kbd>{it.k}</kbd>}
                  </button>
                )
              })}
            </div>
          ))}
        </div>
        <div className="cmd-foot"><span><kbd>↑</kbd><kbd>↓</kbd>to navigate</span><span><kbd>↵</kbd>to select</span><span><kbd>esc</kbd>to close</span></div>
      </div>
    </div>
  )
}
