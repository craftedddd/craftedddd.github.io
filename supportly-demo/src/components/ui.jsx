import { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react'
import { IconBrandWhatsapp, IconBrandInstagram, IconChevronsDown, IconEqual, IconChevronUp } from '@tabler/icons-react'
import { Check as CheckIcon } from 'lucide-react'
import { avatarOf } from '../data/seed'

/* ---------- Toasts ---------- */
const ToastCtx = createContext(() => {})
export const useToast = () => useContext(ToastCtx)
export function ToastProvider({ children }) {
  const [items, setItems] = useState([])
  const push = useCallback((text) => {
    const id = Math.random()
    setItems((s) => [...s.slice(-2), { id, text }])
    setTimeout(() => setItems((s) => s.filter((t) => t.id !== id)), 2600)
  }, [])
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="toasts" role="status" aria-live="polite">
        {items.map((t) => (
          <div key={t.id} className="toast"><CheckIcon size={16} />{t.text}</div>
        ))}
      </div>
    </ToastCtx.Provider>
  )
}

/* ---------- Click outside ---------- */
export function useOutside(open, onClose, ignore) {
  const ref = useRef(null)
  useEffect(() => {
    if (!open) return
    const h = (e) => {
      if (ignore && e.target.closest?.(ignore)) return
      if (ref.current && !ref.current.contains(e.target)) onClose()
    }
    const k = (e) => { if (e.key === 'Escape') onClose() }
    const t = setTimeout(() => document.addEventListener('pointerdown', h), 0)
    document.addEventListener('keydown', k)
    return () => { clearTimeout(t); document.removeEventListener('pointerdown', h); document.removeEventListener('keydown', k) }
  }, [open, onClose, ignore])
  return ref
}

export const isPhone = () => window.matchMedia('(max-width: 767px)').matches
export function useMedia(q) {
  const [m, setM] = useState(() => window.matchMedia(q).matches)
  useEffect(() => {
    const mq = window.matchMedia(q)
    const h = () => setM(mq.matches)
    mq.addEventListener('change', h)
    return () => mq.removeEventListener('change', h)
  }, [q])
  return m
}

/* ---------- Avatars ---------- */
// Contacts created during the demo have no photo, so they get initials.
const NAMES = {}
export const registerName = (id, name) => { NAMES[id] = name }
const initials = (n) => n.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()
const INITIAL_COLORS = { LG: ['var(--green-100)', 'var(--green-600)'], GA: ['var(--red-100)', 'var(--red)'] }
export function Avatar({ id, size = 24, alt = '' }) {
  if (INITIAL_COLORS[id]) {
    const [bg, fg] = INITIAL_COLORS[id]
    return <span className={`av av-${size} av-init`} style={{ background: bg, color: fg }}>{id}</span>
  }
  if (NAMES[id]) return <span className={`av av-${size} av-init`} style={{ background: 'var(--teal-tint)', color: 'var(--teal)' }}>{initials(NAMES[id])}</span>
  const src = avatarOf(id)
  if (!src) return <span className={`av av-${size} av-init`} style={{ color: 'var(--muted)' }}>?</span>
  return <img className={`av av-${size}`} src={src} alt={alt} width={size} height={size} loading="lazy" />
}
export function AvatarStack({ ids, size = 32 }) {
  return <span className="av-stack">{ids.map((i) => <Avatar key={i} id={i} size={size} />)}</span>
}

/* ---------- Channel icons ---------- */
export function ChannelIcon({ channel, size = 16 }) {
  if (channel === 'whatsapp') return <IconBrandWhatsapp size={size} color="#25D366" stroke={2} className="channel-ico" aria-label="WhatsApp" />
  if (channel === 'instagram') return <IconBrandInstagram size={size} color="#E1306C" stroke={2} className="channel-ico" aria-label="Instagram" />
  return <img src="/brand/gmail.svg" width={size} height={size} className="channel-ico" alt="Gmail" />
}
export const channelLabel = (c) => ({ gmail: 'Gmail', whatsapp: 'WhatsApp', instagram: 'Instagram' }[c])

/* ---------- Badges ---------- */
const PRIORITY_CLASS = { Urgent: 'b-urgent', High: 'b-high', Medium: 'b-medium', Low: 'b-low' }
export const PriorityBadge = ({ p }) => <span className={`badge ${PRIORITY_CLASS[p]}`}>{p}</span>
export const TagBadge = ({ children }) => <span className="badge b-indigo">{children}</span>
export const Vip = () => <span className="badge b-vip">VIP</span>
const STATUS_CLASS = { 'In Progress': 'b-blue', 'To Do': 'b-orange', Done: 'b-green' }
export const StatusBadge = ({ s, chevron }) => <span className={`badge sm ${STATUS_CLASS[s] || 'b-gray'}`}>{s}{chevron}</span>
const RESP = { 'Slow Response': 'b-red', 'Fast Response': 'b-green', 'No Response': 'b-gray' }
export const RespBadge = ({ t }) => <span className={`badge sm ${RESP[t]}`}>{t}</span>
export function Priority({ p }) {
  const ico = { High: <IconChevronUp size={16} color="#ef4444" stroke={2.5} />, Medium: <IconEqual size={16} color="#f59e0b" stroke={2.5} />, Low: <IconChevronsDown size={16} color="#2563eb" stroke={2.5} /> }[p]
  return <span className="prio">{ico}{p}</span>
}

export function Check({ on, onChange, label }) {
  return (
    <button type="button" role="checkbox" aria-checked={!!on} aria-label={label}
      className={`check ${on ? 'on' : ''}`} onClick={(e) => { e.stopPropagation(); onChange?.(!on) }}>
      {on && <CheckIcon size={12} strokeWidth={3} />}
    </button>
  )
}

/* Highlight a booking code like #VY-48291 inside text */
export function RichText({ text }) {
  const parts = text.split(/(#VY-\d+|@Finance Team|@Nadia)/g)
  return parts.map((p, i) => {
    if (/^#VY-\d+$/.test(p)) return <a key={i} className="code" href="#" onClick={(e) => e.preventDefault()}>{p}</a>
    if (p === '@Nadia') return <span key={i} className="mention">{p}</span>
    return <span key={i}>{p}</span>
  })
}

// Demo messages are stamped "Just now" so they never clash with the seeded times.
export const nowTime = () => 'Just now'
