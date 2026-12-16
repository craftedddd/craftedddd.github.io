import { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react'
import { Check, ChevronDown, X } from 'lucide-react'
import { IconChevronUp, IconChevronsDown, IconEqual } from '@tabler/icons-react'
import { PEOPLE, avatarOf } from '../data/seed'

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
        {items.map((t) => <div key={t.id} className="toast"><Check size={16} />{t.text}</div>)}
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

/* ---------- Dates ---------- */
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
export const fmt = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${MON[m - 1]} ${d}, ${y}` }
export const fmtShort = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${d} ${MON[m - 1]}, ${y}` }
export const dayNum = (iso) => Math.round(new Date(iso + 'T00:00:00Z').getTime() / 86400000)

/* ---------- Avatars ---------- */
const initials = (n) => n.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()
export function Avatar({ id, size = 24, title = true }) {
  const p = PEOPLE[id]
  const src = avatarOf(id)
  if (!src) return <span className={`av av-init`} style={{ width: size, height: size, fontSize: size * 0.4 }} title={title ? p?.name : undefined}>{initials(p?.name || '?')}</span>
  return <img className="av" src={src} alt={title ? p?.name : ''} title={title ? p?.name : undefined} width={size} height={size} loading="lazy" />
}
export function AvatarStack({ ids, size = 24, max = 3 }) {
  const extra = ids.length - max
  return (
    <span className="av-stack" aria-label={ids.map((i) => PEOPLE[i]?.name).join(', ')}>
      {ids.slice(0, max).map((i) => <Avatar key={i} id={i} size={size} />)}
      {extra > 0 && <span className="av av-more" style={{ width: size, height: size }}>+{extra}</span>}
    </span>
  )
}

export function ProjectLogo({ project: p, size = 16 }) {
  if (p?.logo) return <img className="plogo" src={p.logo} alt="" width={size} height={size} />
  return <span className="plogo plogo-init" style={{ width: size, height: size, fontSize: size * 0.55, background: p?.color || 'var(--primary)' }}>{(p?.name || '?')[0]}</span>
}

/* ---------- Status & priority ---------- */
export const STATUS = {
  todo: { label: 'To Do', cls: 'st-todo', col: 'To-Do', dot: '#F97316' },
  progress: { label: 'In Progress', cls: 'st-progress', col: 'In Progress', dot: '#2563EB' },
  review: { label: 'Review', cls: 'st-review', col: 'Review', dot: '#A855F7' },
  done: { label: 'Done', cls: 'st-done', col: 'Done', dot: '#22C55E' },
}
export const STATUS_KEYS = ['todo', 'progress', 'review', 'done']
export function StatusBadge({ status }) {
  return <span className={`badge ${STATUS[status].cls}`}>{STATUS[status].label}</span>
}
export const PRIORITY = { high: 'High', medium: 'Medium', low: 'Low' }
export function Priority({ level }) {
  const I = level === 'high' ? IconChevronUp : level === 'medium' ? IconEqual : IconChevronsDown
  return <span className={`prio prio-${level}`}><I size={16} stroke={2.2} />{PRIORITY[level]}</span>
}

/* ---------- Checkbox ---------- */
export function Checkbox({ checked, onChange, label, indeterminate }) {
  return (
    <button type="button" role="checkbox" aria-checked={indeterminate ? 'mixed' : checked} aria-label={label}
      className={`cbx ${checked || indeterminate ? 'on' : ''}`} onClick={(e) => { e.stopPropagation(); onChange(!checked) }}>
      {checked && <Check size={12} strokeWidth={3} />}
      {!checked && indeterminate && <span className="cbx-dash" />}
    </button>
  )
}

/* ---------- Dropdown menu ---------- */
export function Menu({ trigger, items, align = 'right', className = '', label }) {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const ref = useOutside(open, close)
  return (
    <span className={`menu-wrap ${className}`} ref={ref} onClick={(e) => e.stopPropagation()}>
      {trigger({ open, toggle: () => setOpen((o) => !o), 'aria-label': label })}
      {open && (
        <div className={`pop menu menu-${align}`} role="menu">
          {items.filter(Boolean).map((it, i) => it === '-' ? <div key={i} className="menu-sep" /> : (
            <button key={i} role="menuitem" className={`menu-item ${it.danger ? 'danger' : ''} ${it.active ? 'active' : ''}`}
              onClick={() => { setOpen(false); it.onClick?.() }}>
              {it.icon && <it.icon size={16} />}<span>{it.label}</span>{it.active && <Check size={14} className="ml-auto" />}
            </button>
          ))}
        </div>
      )}
    </span>
  )
}

/* ---------- Select ---------- */
export function Select({ value, options, onChange, render, label, className = '' }) {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const ref = useOutside(open, close)
  const cur = options.find((o) => o.value === value)
  return (
    <div className={`select ${className}`} ref={ref}>
      <button type="button" className="input select-btn" aria-label={label} aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="select-val">{cur ? (render ? render(cur) : cur.label) : <span className="muted">{label}</span>}</span>
        <ChevronDown size={16} className="muted" />
      </button>
      {open && (
        <div className="pop menu menu-full" role="listbox">
          {options.map((o) => (
            <button key={o.value} role="option" aria-selected={o.value === value} className={`menu-item ${o.value === value ? 'active' : ''}`}
              onClick={() => { onChange(o.value); setOpen(false) }}>
              {render ? render(o) : o.label}{o.value === value && <Check size={14} className="ml-auto" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

/* ---------- Modal & drawer ---------- */
export function Modal({ onClose, children, className = '', label }) {
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', k)
    return () => document.removeEventListener('keydown', k)
  }, [onClose])
  return (
    <div className="overlay" onPointerDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className={`modal ${className}`} role="dialog" aria-modal="true" aria-label={label}>{children}</div>
    </div>
  )
}
export function Drawer({ onClose, children, label, className = '' }) {
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', k)
    return () => document.removeEventListener('keydown', k)
  }, [onClose])
  return (
    <div className="overlay overlay-drawer" onPointerDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <aside className={`drawer ${className}`} role="dialog" aria-modal="true" aria-label={label}>{children}</aside>
    </div>
  )
}
export function CloseBtn({ onClick, label = 'Close' }) {
  return <button className="icon-btn ghost" onClick={onClick} aria-label={label}><X size={16} /></button>
}

export function Empty({ icon: I, title, text, children }) {
  return (
    <div className="empty">
      {I && <span className="empty-ico"><I size={20} /></span>}
      <p className="semibold">{title}</p>
      {text && <p className="muted t-sm">{text}</p>}
      {children}
    </div>
  )
}
