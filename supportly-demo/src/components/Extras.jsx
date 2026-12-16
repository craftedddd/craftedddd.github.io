import { useEffect, useState } from 'react'
import { Phone, PhoneOff, Mic, MicOff, Info, RotateCcw, X, Bell, ListTodo, Settings, MessageSquare, Building2 } from 'lucide-react'
import { IconReportAnalytics } from '@tabler/icons-react'
import { Avatar, useOutside } from './ui'
import { PEOPLE } from '../data/seed'

const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

/* ---------------- Incoming call ---------------- */
export function IncomingCall({ onAccept, onAssign, onMissed }) {
  const [left, setLeft] = useState(30)
  const [assign, setAssign] = useState(false)
  useEffect(() => {
    if (left <= 0) { onMissed(); return }
    const t = setTimeout(() => setLeft((x) => x - 1), 1000)
    return () => clearTimeout(t)
  }, [left, onMissed])
  return (
    <div className="pop call-pop" role="alertdialog" aria-label="Incoming call" style={{ position: 'fixed', left: 'min(263px, calc(100vw - 296px))', bottom: 72, zIndex: 85 }}>
      <p className="title">Incoming Call</p>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, padding: '16px 0 12px' }}>
        <Avatar id="olivia" size={56} />
        <p className="semibold">Olivia Bennett</p>
        <p className="t-xs muted">+44 7700 900123</p>
      </div>
      <div className="call-info" style={{ marginBottom: 16 }}>
        <span>Related Ticket</span><span className="medium">#SPT-153</span>
        <span>Subject</span><span className="medium">Flight cancellation</span>
      </div>
      {assign ? (
        <div style={{ padding: '0 8px' }}>
          {['sofia', 'nadia'].map((p) => <button key={p} className="menu-item" onClick={() => onAssign(p)}><Avatar id={p} size={24} />{PEOPLE[p]}</button>)}
          <button className="menu-item muted" onClick={() => setAssign(false)}>Back</button>
        </div>
      ) : (
        <div className="call-btns">
          <button className="btn btn-outline" onClick={() => setAssign(true)}>Assign</button>
          <button className="btn btn-green" onClick={onAccept}><span className="countdown" style={{ borderColor: '#fff', borderRightColor: 'rgba(255,255,255,.4)', color: '#fff' }}>{left}</span>Accept</button>
        </div>
      )}
    </div>
  )
}

/* ---------------- Active call bar ---------------- */
export function CallBar({ who, outbound, onEnd }) {
  const [t, setT] = useState(0)
  const [connected, setConnected] = useState(!outbound)
  const [mute, setMute] = useState(false)
  useEffect(() => {
    if (!connected) { const c = setTimeout(() => setConnected(true), 2500); return () => clearTimeout(c) }
    const i = setInterval(() => setT((x) => x + 1), 1000)
    return () => clearInterval(i)
  }, [connected])
  return (
    <div className="call-bar" role="status">
      <Avatar id={who.id} size={32} />
      <span><p className="medium" style={{ fontSize: 13 }}>{who.name}</p><p style={{ fontSize: 11, opacity: .7 }}>{connected ? fmt(t) : 'Calling…'}</p></span>
      <button className="icon-btn" style={{ color: '#fff' }} aria-label={mute ? 'Unmute' : 'Mute'} onClick={() => setMute(!mute)}>{mute ? <MicOff size={16} /> : <Mic size={16} />}</button>
      <button className="end" aria-label="End call" onClick={() => onEnd(connected ? t : 0)}><PhoneOff size={16} /></button>
    </div>
  )
}

/* ---------------- Demo badge ---------------- */
export function DemoBadge({ onReset }) {
  const [open, setOpen] = useState(false)
  const ref = useOutside(open, () => setOpen(false))
  return (
    <div className="demo-badge" ref={ref}>
      {open && (
        <div className="pop demo-card" role="dialog" aria-label="About this demo">
          <div className="row" style={{ justifyContent: 'space-between' }}><p className="semibold">About this demo</p><button className="icon-btn sm" onClick={() => setOpen(false)} aria-label="Close"><X size={14} /></button></div>
          <p className="t-xs muted">Supportly is a customer support workspace concept, designed and prototyped as a portfolio case study. Every person, booking and message here is fictional.</p>
          <p className="t-xs muted">Try replying to Olivia, opening the AI tools, creating a task, or pressing ⌘K. Changes reset when you refresh the page.</p>
          <button className="btn btn-outline" onClick={() => { setOpen(false); onReset() }}><RotateCcw size={14} />Reset demo</button>
        </div>
      )}
      <button className="demo-pill" onClick={() => setOpen(!open)} aria-expanded={open}><i />Portfolio demo · fictional data<Info size={14} /></button>
    </div>
  )
}

/* ---------------- Not in demo ---------------- */
const NA = {
  notification: [Bell, 'Notification'], workflow: [ListTodo, 'Workflow'], analytics: [IconReportAnalytics, 'Analytics'],
  settings: [Settings, 'Settings'], chat: [MessageSquare, 'Internal Chat'], workspace: [Building2, 'Workspaces'],
}
export function NotAvailable({ page, onBack }) {
  const [I, label] = NA[page] || NA.settings
  return (
    <div className="na">
      <div className="na-card">
        <span className="ico"><I size={24} /></span>
        <h2>{label} is not included in this demo</h2>
        <p className="muted">This prototype focuses on the ticket inbox, contacts and knowledge base. The {label.toLowerCase()} screens are part of the full design.</p>
        <button className="btn btn-teal lg" onClick={onBack}>Back to Tickets</button>
      </div>
    </div>
  )
}
