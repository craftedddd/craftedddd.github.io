import { TicketSlash, Bell, ContactRound, Book, ListTodo, Settings, PhoneCall, ChevronDown } from 'lucide-react'
import { IconReportAnalytics, IconMessage } from '@tabler/icons-react'
import { AGENT, WORKSPACE, FOLDERS } from '../data/seed'

const MAIN = [
  { id: 'notification', label: 'Notification', icon: Bell },
  { id: 'contacts', label: 'Contacts', icon: ContactRound },
  { id: 'kb', label: 'Knowledge Base', icon: Book },
  { id: 'workflow', label: 'Workflow', icon: ListTodo },
  { id: 'analytics', label: 'Analytics', icon: IconReportAnalytics },
  { id: 'settings', label: 'Settings', icon: Settings },
]

export const CONTACT_VIEWS = [['all', 'All Contacts'], ['private', 'Private Contacts'], ['shared', 'Shared Contacts'], ['auto', 'Auto-Created Contacts']]

/** Left navigation. On tablet and phone it becomes a slide-in drawer. */
export default function Sidebar({ page, folder, counts, contactView, onContactView, open, onNav, onFolder, onCall, callBadge, onClose }) {
  const Btn = ({ id, label, icon: Icon, onClick, count }) => (
    <button className={`menu-btn ${page === id ? 'active' : ''}`} onClick={onClick || (() => onNav(id))} aria-current={page === id ? 'page' : undefined}>
      <Icon size={16} strokeWidth={1.75} />
      <span>{label}</span>
      {count ? <span className="count">{count}</span> : null}
    </button>
  )
  return (
    <>
      <div className={`scrim ${open ? 'open' : ''}`} onClick={onClose} />
      <nav className={`sidebar ${open ? 'open' : ''}`} aria-label="Main">
        <div className="sb-head">
          <button className="sb-head-inner" style={{ width: '100%', textAlign: 'left' }} onClick={() => onNav('workspace')}>
            <img className="sb-logo" src={WORKSPACE.logo} alt="" width="32" height="32" />
            <span className="grow">
              <p className="semibold">{WORKSPACE.name}</p>
              <p className="t-xs">{WORKSPACE.domain}</p>
            </span>
            <ChevronDown size={16} />
          </button>
        </div>
        <div className="sb-body">
          <div className="sb-menu">
            <Btn id="tickets" label="Tickets" icon={TicketSlash} onClick={() => onFolder(folder)} />
            {page === 'tickets' && (
              <div className="menu-sub">
                <div className="menu-sub-line" />
                <div className="menu-sub-list">
                  {FOLDERS.map((f) => (
                    <button key={f.id} className={`data-sb ${folder === f.id ? 'active' : ''}`} onClick={() => onFolder(f.id)}>
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {MAIN.map((m) => (
              <div key={m.id} style={{ display: 'contents' }}>
                <Btn {...m} />
                {m.id === 'contacts' && page === 'contacts' && (
                  <div className="menu-sub">
                    <div className="menu-sub-line" />
                    <div className="menu-sub-list">
                      {CONTACT_VIEWS.map(([id, label]) => (
                        <button key={id} className={`data-sb ${contactView === id ? 'active' : ''}`} onClick={() => onContactView(id)}>{label}</button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="sb-menu">
            <p className="sb-label">Conversation</p>
            <Btn id="chat" label="Internal Chat" icon={IconMessage} />
            <Btn id="call" label="Call" icon={PhoneCall} onClick={onCall} count={callBadge} />
          </div>
        </div>
        <div className="sb-foot">
          <div className="sb-user">
            <img src={AGENT.avatar} alt="" width="32" height="32" />
            <span className="grow">
              <p className="semibold">{AGENT.name}</p>
              <p className="t-xs ellipsis">{AGENT.email}</p>
            </span>
            <button className="icon-btn sm" aria-label="Settings" onClick={() => onNav('settings')}><Settings size={16} /></button>
          </div>
        </div>
      </nav>
    </>
  )
}
