import { useCallback, useState } from 'react'
import { Search, Bell, ChevronDown, ChevronLeft, Menu as MenuIcon, ExternalLink, LogOut, User, RotateCcw } from 'lucide-react'
import { IconLayoutGrid } from '@tabler/icons-react'
import { NOTIFICATIONS, PEOPLE, ME, APPS } from '../data/seed'
import { Avatar, ProjectLogo, Menu, useOutside, useToast } from './ui'

export default function Topbar({ title, sub, project, back, crumb, onMenu, onSearch, onReset, onOpenApp, children }) {
  const toast = useToast()
  const [bell, setBell] = useState(false)
  const [grid, setGrid] = useState(false)
  const [notes, setNotes] = useState(NOTIFICATIONS)
  const closeBell = useCallback(() => setBell(false), [])
  const closeGrid = useCallback(() => setGrid(false), [])
  const bellRef = useOutside(bell, closeBell)
  const gridRef = useOutside(grid, closeGrid)
  const unread = notes.filter((n) => n.unread).length

  return (
    <header className="topbar">
      <button className="icon-btn ghost t-only" onClick={onMenu} aria-label="Open menu"><MenuIcon size={20} /></button>
      {back && <button className="icon-btn back-btn" onClick={back} aria-label="Back"><ChevronLeft size={16} /></button>}
      {project && <ProjectLogo project={project} size={40} />}
      <div className="tb-title">
        <h1>{crumb ? <><span className="muted crumb" onClick={back}>{crumb} /</span> {title}</> : title}</h1>
        {sub && <p className="muted">{sub}</p>}
      </div>
      {children}
      <div className="tb-actions">
        <button className="icon-btn ghost" onClick={onSearch} aria-label="Search (⌘K)" title="Search (⌘K)"><Search size={20} /></button>
        <div className="pop-wrap" ref={bellRef}>
          <button className="icon-btn ghost" onClick={() => setBell(!bell)} aria-label={`Notifications, ${unread} unread`} aria-expanded={bell}>
            <Bell size={20} />{unread > 0 && <i className="dot-badge" />}
          </button>
          {bell && (
            <div className="pop notif" role="dialog" aria-label="Notifications">
              <div className="pop-head"><b>Notifications</b>
                <button className="link-btn" onClick={() => setNotes((s) => s.map((n) => ({ ...n, unread: false })))}>Mark all as read</button>
              </div>
              {notes.map((n, i) => (
                <button key={i} className={`notif-item ${n.unread ? 'unread' : ''}`} onClick={() => setNotes((s) => s.map((x, j) => j === i ? { ...x, unread: false } : x))}>
                  <Avatar id={n.who} size={32} />
                  <span><b>{PEOPLE[n.who].name}</b> {n.text}<small className="muted">{n.when}</small></span>
                  {n.unread && <i className="unread-dot" />}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="pop-wrap d-only-flex" ref={gridRef}>
          <button className="icon-btn ghost" onClick={() => setGrid(!grid)} aria-label="Planly apps" aria-expanded={grid}><IconLayoutGrid size={20} stroke={1.75} /></button>
          {grid && (
            <div className="pop app-switch" role="dialog" aria-label="Planly apps">
              <p className="t-xs muted semibold">More from Planly</p>
              <div className="app-switch-grid">
                {APPS.filter((a) => a.family).map((a) => (
                  <button key={a.id} onClick={() => { setGrid(false); a.demo ? window.open(a.demo, '_blank', 'noopener') : onOpenApp(a.id) }}>
                    <img src={a.icon} alt="" width={32} height={32} /><span>{a.name}</span>{a.demo && <ExternalLink size={12} className="muted" />}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
        <Menu label="Account" trigger={(p) => (
          <button className="tb-avatar" onClick={p.toggle} aria-label={p['aria-label']} aria-expanded={p.open}>
            <Avatar id={ME} size={40} /><ChevronDown size={16} className="muted d-only" />
          </button>
        )} items={[
          { label: PEOPLE[ME].name, icon: User, onClick: () => toast('Profile settings are not part of this demo') },
          { label: 'Reset demo data', icon: RotateCcw, onClick: onReset },
          '-',
          { label: 'Log out', icon: LogOut, onClick: () => toast('No login in this demo, so nothing to log out of') },
        ]} />
      </div>
    </header>
  )
}
