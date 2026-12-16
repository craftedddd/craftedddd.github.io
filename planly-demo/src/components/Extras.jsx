import { useEffect, useMemo, useRef, useState } from 'react'
import { Info, RotateCcw, X, Flag, MessagesSquare, Search, Plus, FileText, LayoutTemplate, House, CornerDownLeft, Copy, Mail } from 'lucide-react'
import { IconApps } from '@tabler/icons-react'
import { TEAMS } from '../data/seed'
import { Modal, CloseBtn, ProjectLogo, StatusBadge, useOutside, useToast } from './ui'

/* ---------------- Demo badge ---------------- */
export function DemoBadge({ onReset, open, setOpen }) {
  const ref = useOutside(open, () => setOpen(false))
  return (
    <div className="demo-badge" ref={ref}>
      {open && (
        <div className="pop demo-card" role="dialog" aria-label="About this demo">
          <div className="row between"><p className="semibold">About this demo</p><button className="icon-btn ghost xs" onClick={() => setOpen(false)} aria-label="Close"><X size={14} /></button></div>
          <p className="t-xs muted">Planly is a project management workspace concept for small teams, designed and prototyped as a portfolio case study. Every person, company and number here is fictional.</p>
          <p className="t-xs muted">Try dragging cards on the Board, adding a task, building a form, or pressing ⌘K. Changes reset when you refresh the page.</p>
          <button className="btn btn-outline sm" onClick={() => { setOpen(false); onReset() }}><RotateCcw size={14} />Reset demo</button>
        </div>
      )}
      <button className="demo-pill" onClick={() => setOpen(!open)} aria-expanded={open}><i />Portfolio demo · fictional data<Info size={14} /></button>
    </div>
  )
}

/* ---------------- Not in demo ---------------- */
const NA = { milestone: [Flag, 'Milestone'], discussion: [MessagesSquare, 'Discussion'] }
export function NotAvailable({ page, onBack }) {
  const [I, label] = NA[page] || NA.milestone
  return (
    <div className="na">
      <div className="na-card">
        <span className="ico"><I size={24} /></span>
        <h2>{label} is not included in this demo</h2>
        <p className="muted">This prototype focuses on the dashboard, tasks, form builder, templates and apps. The {label.toLowerCase()} screens are part of the full design.</p>
        <button className="btn btn-primary" onClick={onBack}>Back to the project</button>
      </div>
    </div>
  )
}

/* ---------------- Invite ---------------- */
export function InviteModal({ project, onClose }) {
  const toast = useToast()
  const [email, setEmail] = useState('')
  const [team, setTeam] = useState(TEAMS[0])
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  const link = `https://arunika.planly.app/join/${project.id}`
  return (
    <Modal onClose={onClose} className="modal-sm" label="Invite people">
      <div className="modal-head"><h2>Invite to {project.name}</h2><CloseBtn onClick={onClose} /></div>
      <form className="modal-body form" onSubmit={(e) => { e.preventDefault(); if (!ok) return; toast(`Invite sent to ${email} (not really, this is a demo)`); onClose() }}>
        <label className="field"><span>Email address</span><input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.com" autoFocus /></label>
        <label className="field"><span>Team</span><select className="input" value={team} onChange={(e) => setTeam(e.target.value)}>{TEAMS.map((t) => <option key={t}>{t}</option>)}</select></label>
        <div className="copy-link"><span className="t-xs muted clamp-1">{link}</span><button type="button" className="btn btn-ghost sm" onClick={() => { navigator.clipboard?.writeText(link); toast('Invite link copied') }}><Copy size={14} />Copy link</button></div>
        <div className="row gap-8 end"><button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button><button className="btn btn-primary" disabled={!ok}><Mail size={16} />Send invite</button></div>
      </form>
    </Modal>
  )
}

/* ---------------- Command palette ---------------- */
export function CommandPalette({ projects, tasks, onClose, run }) {
  const [q, setQ] = useState('')
  const [i, setI] = useState(0)
  const input = useRef(null)
  useEffect(() => { input.current?.focus() }, [])
  const items = useMemo(() => {
    const all = [
      { group: 'Actions', label: 'New task', icon: Plus, act: ['newTask'] },
      { group: 'Actions', label: 'New project', icon: Plus, act: ['newProject'] },
      { group: 'Actions', label: 'New form', icon: FileText, act: ['newForm'] },
      { group: 'Navigation', label: 'Dashboard', icon: House, act: ['go', { page: 'dashboard' }] },
      ...projects.map((p) => ({ group: 'Navigation', label: p.name, logo: p, act: ['go', { page: 'project', project: p.id, tab: 'overview' }] })),
      { group: 'Navigation', label: 'Template Library', icon: LayoutTemplate, act: ['go', { page: 'templates' }] },
      { group: 'Navigation', label: 'Apps', icon: IconApps, act: ['go', { page: 'apps' }] },
      ...tasks.map((t) => ({ group: 'Tasks', label: t.title, status: t.status, act: ['task', t.id] })),
    ]
    const s = q.trim().toLowerCase()
    return (s ? all.filter((x) => x.label.toLowerCase().includes(s)) : all.filter((x) => x.group !== 'Tasks').concat(all.filter((x) => x.group === 'Tasks').slice(0, 4))).slice(0, 30)
  }, [q, projects, tasks])
  useEffect(() => setI(0), [q])
  const key = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setI((x) => Math.min(items.length - 1, x + 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setI((x) => Math.max(0, x - 1)) }
    if (e.key === 'Enter' && items[i]) { run(items[i].act); onClose() }
  }
  let last = null
  return (
    <Modal onClose={onClose} className="modal-palette" label="Command palette">
      <div className="pal-input"><Search size={16} className="muted" /><input ref={input} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={key} placeholder="Search tasks, projects or actions" aria-label="Search" />
        <kbd>esc</kbd></div>
      <div className="pal-list" role="listbox">
        {items.map((it, idx) => {
          const head = it.group !== last ? <p className="pal-group">{(last = it.group)}</p> : null
          const I = it.icon
          return (
            <div key={idx}>
              {head}
              <button role="option" aria-selected={i === idx} className={`pal-item ${i === idx ? 'on' : ''}`} onMouseEnter={() => setI(idx)} onClick={() => { run(it.act); onClose() }}>
                {it.logo ? <ProjectLogo project={it.logo} size={16} /> : I ? <I size={16} /> : <span className="pal-dot" />}
                <span className="clamp-1">{it.label}</span>
                {it.status && <StatusBadge status={it.status} />}
                {i === idx && <CornerDownLeft size={14} className="muted ml-auto" />}
              </button>
            </div>
          )
        })}
        {!items.length && <p className="muted t-sm pal-empty">No results for “{q}”</p>}
      </div>
    </Modal>
  )
}
