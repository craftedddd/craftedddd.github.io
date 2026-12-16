import { useState } from 'react'
import { Search, PlusCircle, Heart, Flame, Laptop, ChevronLeft, ChevronDown, ChevronUp, FileText, ClipboardList, LayoutGrid, Star } from 'lucide-react'
import { CATEGORIES, TEMPLATES, APPS } from '../data/seed'
import { Modal, CloseBtn, Empty } from './ui'

const fmtLikes = (n) => (typeof n === 'number' && n >= 1000 ? (n / 1000).toFixed(n % 1000 ? 1 : 0).replace('.0', '') + 'k' : n)

/* A small drawn preview instead of a grey box. */
export function Thumb({ color = '#4F46E5', kind = 'project' }) {
  return (
    <div className="thumb" style={{ '--c': color }} aria-hidden="true">
      {kind === 'form' ? (
        <div className="thumb-form"><i className="h" /><i /><i className="half" /><i className="half" /><i /><i className="area" /><i className="btn" /></div>
      ) : (
        <div className="thumb-board">{[3, 2, 4].map((n, c) => <div key={c}>{[...Array(n)].map((_, i) => <i key={i} />)}</div>)}</div>
      )}
    </div>
  )
}

export function TemplateGrid({ items, liked, onLike, onOpen, onScratch, kind = 'project', selected }) {
  return (
    <div className="tpl-grid">
      <button className="tpl-card tpl-scratch" onClick={onScratch}><PlusCircle size={24} /><span>Build from scratch</span></button>
      {items.map((t) => (
        <div key={t.id} className={`tpl-card ${selected === t.id ? 'sel' : ''}`}>
          <button className="tpl-hit" onClick={() => onOpen(t)} aria-label={`Open ${t.name}`} />
          <div className="tpl-thumb">
            <Thumb color={t.color || '#4F46E5'} kind={kind} />
            {t.trending && <span className="trending"><Flame size={14} />Trending</span>}
            <button className={`like ${liked[t.id] ? 'on' : ''}`} onClick={() => onLike(t.id)} aria-pressed={!!liked[t.id]} aria-label={`Like ${t.name}`}>
              <Heart size={16} fill={liked[t.id] ? 'currentColor' : 'none'} />
            </button>
          </div>
          <div className="tpl-info">
            <p className="semibold">{t.name}</p>
            <p className="t-xs muted row gap-12"><span className="row gap-4"><Laptop size={14} />{t.uses} uses</span>
              <span className="row gap-4"><Heart size={14} />{fmtLikes(typeof t.likes === 'number' ? t.likes + (liked[t.id] ? 1 : 0) : t.likes)} likes</span></p>
          </div>
        </div>
      ))}
    </div>
  )
}

export function useTemplateFilter(list) {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All Category')
  const items = list.filter((t) => (cat === 'All Category' || (cat === 'Popular' ? t.trending || t.cat === 'Popular' : t.cat === cat)) && t.name.toLowerCase().includes(q.toLowerCase()))
  const bar = (
    <>
      <label className="search search-full"><Search size={16} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" aria-label="Search templates" /></label>
      <div className="chips" role="tablist" aria-label="Category">
        {CATEGORIES.map((c) => <button key={c} role="tab" aria-selected={cat === c} className={`chip ${cat === c ? 'on' : ''}`} onClick={() => setCat(c)}>{c}</button>)}
      </div>
    </>
  )
  return { items, bar }
}

function AppRow({ app }) {
  return (
    <div className="app-row card">
      <img src={app.icon} alt="" width={44} height={44} className="app-ico" />
      <div><p className="semibold">{app.name}</p><p className="muted t-sm">{app.desc}</p>
        <p className="t-xs muted row gap-12 mt-8"><span className="row gap-4"><Star size={14} className="tx-blue" />{app.rating}</span><span className="row gap-4"><Laptop size={14} />{app.uses} uses</span><span className="row gap-4"><Heart size={14} />{app.likes} likes</span></p>
      </div>
    </div>
  )
}

export function TemplateDetail({ t, liked, onBack, onClose, onUse }) {
  const [tab, setTab] = useState('desc')
  const [openForm, setOpenForm] = useState(0)
  const [name, setName] = useState(t.name)
  const [step, setStep] = useState(false)
  return (
    <>
      <div className="modal-head">
        <button className="btn btn-ghost sm" onClick={onBack}><ChevronLeft size={16} />Back</button>
        <CloseBtn onClick={onClose} />
      </div>
      <div className="tpl-hero">
        <div className="tpl-hero-thumb"><Thumb color={t.color} /></div>
        <div className="grow">
          <p className="t-lg semibold">{t.name}</p>
          <p className="muted t-sm">{t.cat} template</p>
          <p className="t-xs muted row gap-12 mt-8"><span className="row gap-4"><Laptop size={14} />{t.uses} uses</span><span className="row gap-4"><Heart size={14} />{fmtLikes(t.likes + (liked[t.id] ? 1 : 0))} likes</span></p>
        </div>
        {!step && <button className="btn btn-primary" onClick={() => setStep(true)}>Use this template</button>}
      </div>
      {step && (
        <form className="use-step" onSubmit={(e) => { e.preventDefault(); if (name.trim()) onUse(t, name.trim()) }}>
          <label className="field grow"><span>Project name</span><input className="input" value={name} onChange={(e) => setName(e.target.value)} autoFocus /></label>
          <button type="button" className="btn btn-outline" onClick={() => setStep(false)}>Cancel</button>
          <button className="btn btn-primary" disabled={!name.trim()}>Create project</button>
        </form>
      )}
      <div className="tabs tabs-pad" role="tablist">
        {[['desc', 'Description', FileText], ['forms', 'Form Contact', ClipboardList], ['apps', 'Installed Apps', LayoutGrid]].map(([k, l, I]) => (
          <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}><I size={16} />{l}</button>
        ))}
      </div>
      <div className="modal-body tpl-body">
        {tab === 'desc' && (
          <>
            <h3>Template Description</h3>
            <p className="muted">{t.desc}</p>
            <p className="muted mt-8">Perfect for:</p>
            <ul className="bullets muted">{t.perfect.map((x) => <li key={x}>{x}</li>)}</ul>
            <h3 className="mt-16">Included Tasks</h3>
            <p className="muted">Pre-built tasks to help you go from idea to done faster:</p>
            <ul className="bullets muted">{t.tasks.map((x) => <li key={x}>{x}</li>)}</ul>
          </>
        )}
        {tab === 'forms' && (
          <>
            <p className="t-sm muted">{t.forms.length} Form Included</p>
            {t.forms.map((f, i) => (
              <div key={f.name} className="accordion card">
                <button className="acc-head" onClick={() => setOpenForm(openForm === i ? -1 : i)} aria-expanded={openForm === i}>
                  <b>{f.name}</b>{openForm === i ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {openForm === i && <div className="acc-body muted">Form Fields:<ul className="bullets">{f.fields.map((x) => <li key={x}>{x}</li>)}</ul></div>}
              </div>
            ))}
          </>
        )}
        {tab === 'apps' && (
          <>
            <p className="t-sm muted">{t.apps.length} Installed Apps</p>
            {t.apps.map((id) => <AppRow key={id} app={APPS.find((a) => a.id === id)} />)}
          </>
        )}
      </div>
    </>
  )
}

export function NewProjectModal({ liked, onLike, onClose, onUse, onScratch, startWith, scratchFirst }) {
  const [open, setOpen] = useState(startWith || null)
  const [scratch, setScratch] = useState(!!scratchFirst)
  const [name, setName] = useState('')
  const { items, bar } = useTemplateFilter(TEMPLATES)
  return (
    <Modal onClose={onClose} className="modal-xl" label="Create new project">
      {open ? <TemplateDetail t={open} liked={liked} onBack={() => setOpen(null)} onClose={onClose} onUse={onUse} /> : scratch ? (
        <>
          <div className="modal-head"><h2>Build from scratch</h2><CloseBtn onClick={onClose} /></div>
          <form className="modal-body form" onSubmit={(e) => { e.preventDefault(); if (name.trim()) onScratch(name.trim()) }}>
            <label className="field"><span>Project name</span><input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Sunrise Bakery Website" autoFocus /></label>
            <p className="t-sm muted">You get the three default teams and an empty board. Add tasks after it is created.</p>
            <div className="row gap-8 end"><button type="button" className="btn btn-outline" onClick={() => setScratch(false)}>Back</button><button className="btn btn-primary" disabled={!name.trim()}>Create project</button></div>
          </form>
        </>
      ) : (
        <>
          <div className="modal-head"><h2>Create New Projects</h2><CloseBtn onClick={onClose} /></div>
          <div className="modal-filters">{bar}</div>
          <div className="modal-body">
            <TemplateGrid items={items} liked={liked} onLike={onLike} onOpen={setOpen} onScratch={() => setScratch(true)} />
            {!items.length && <Empty title="No templates found" text="Try another category or search." />}
          </div>
        </>
      )}
    </Modal>
  )
}

export default function TemplateLibrary({ liked, onLike, onOpen, onScratch }) {
  const { items, bar } = useTemplateFilter(TEMPLATES)
  return (
    <>
      <div className="lib-search">{bar.props.children[0]}</div>
      <div className="lib-chips">{bar.props.children[1]}</div>
      <div className="content">
        <TemplateGrid items={items} liked={liked} onLike={onLike} onOpen={onOpen} onScratch={onScratch} />
        {!items.length && <Empty title="No templates found" text="Try another category or search." />}
      </div>
    </>
  )
}
