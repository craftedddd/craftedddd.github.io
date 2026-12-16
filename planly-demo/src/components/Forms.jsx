import { useState } from 'react'
import { Search, Plus, MoreHorizontal, ArrowUpDown, Pencil, Eye, Copy, Trash2, Inbox, LayoutDashboard, Play, Save, Share2, Monitor, Smartphone,
  Square, LayoutPanelTop, Grid3x3, Heading, Type, RectangleHorizontal, MoveVertical, Minus, AlignLeft, Image, Video, Code, FormInput, TextCursorInput,
  List, Link, CheckSquare, CircleDot, ChevronDown, ChevronRight, Upload, Send, AlignStartVertical, AlignCenterVertical, AlignEndVertical, ArrowDown, ArrowRight, X, Plus as PlusIcon, Gauge } from 'lucide-react'
import { FORM_TEMPLATES, FORM_FIELDS, SUBMISSIONS } from '../data/seed'
import { Modal, CloseBtn, Menu, Checkbox, Empty, Select, useToast } from './ui'
import { TemplateGrid, useTemplateFilter } from './Templates'

const COLORS = { ft1: '#4F46E5', ft2: '#0EA5E9', ft3: '#DC2626', ft4: '#16A34A', ft5: '#7C3AED', ft6: '#F97316', ft7: '#DB2777' }

/* ---------------- List ---------------- */
export function FormList({ forms, onOpen, onNew, onEdit, onDuplicate, onDelete }) {
  const [q, setQ] = useState('')
  const [status, setStatus] = useState('all')
  const [sort, setSort] = useState(null)
  const [sel, setSel] = useState([])
  let rows = forms.filter((f) => f.name.toLowerCase().includes(q.toLowerCase()) && (status === 'all' || f.status === status))
  if (sort) rows = [...rows].sort((a, b) => a.name.localeCompare(b.name) * (sort === 'asc' ? 1 : -1))
  const all = rows.length > 0 && sel.length === rows.length
  return (
    <div className="content">
      <div className="toolbar">
        <label className="search"><Search size={16} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" aria-label="Search forms" /></label>
        <Select className="w-160" label="Status" value={status} onChange={setStatus} options={[{ value: 'all', label: 'All status' }, { value: 'published', label: 'Published' }, { value: 'draft', label: 'Draft' }]} />
        {sel.length > 0 && <button className="btn btn-outline sm danger" onClick={() => { sel.forEach(onDelete); setSel([]) }}><Trash2 size={14} />Delete {sel.length}</button>}
        <button className="btn btn-primary ml-auto" onClick={onNew}><Plus size={16} />New Form</button>
      </div>
      <div className="card table-wrap">
        <table className="table table-list">
          <thead><tr>
            <th className="cell-cbx"><Checkbox checked={all} indeterminate={sel.length > 0 && !all} onChange={() => setSel(all ? [] : rows.map((r) => r.id))} label="Select all forms" /></th>
            <th><button className="th-sort" onClick={() => setSort(sort === 'asc' ? 'desc' : 'asc')}>Form Name <ArrowUpDown size={14} /></button></th>
            <th>Submission Count</th><th>Created By</th><th>Status</th><th>Last Update</th><th aria-label="Actions" />
          </tr></thead>
          <tbody>
            {rows.map((f) => (
              <tr key={f.id} className="row-click" onClick={() => onOpen(f.id)} tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && onOpen(f.id)}>
                <td className="cell-cbx"><Checkbox checked={sel.includes(f.id)} onChange={() => setSel((s) => s.includes(f.id) ? s.filter((x) => x !== f.id) : [...s, f.id])} label={`Select ${f.name}`} /></td>
                <td className="medium cell-title" data-label="Form">{f.name}</td>
                <td data-label="Submissions">{f.count.toLocaleString('en-US')}</td>
                <td data-label="Created by">Admin</td>
                <td data-label="Status"><span className={`badge ${f.status === 'published' ? 'st-done' : 'st-todo'}`}>{f.status === 'published' ? 'Published' : 'Draft'}</span></td>
                <td data-label="Updated">{f.updated}</td>
                <td className="cell-act">
                  <Menu label={`Actions for ${f.name}`} trigger={(p) => <button className="icon-btn ghost sm" onClick={p.toggle} aria-label={p['aria-label']}><MoreHorizontal size={16} /></button>} items={[
                    { label: 'View submissions', icon: Inbox, onClick: () => onOpen(f.id) },
                    { label: 'Edit form', icon: Pencil, onClick: () => onEdit(f.id) },
                    { label: 'Duplicate', icon: Copy, onClick: () => onDuplicate(f.id) },
                    '-',
                    { label: 'Delete', icon: Trash2, danger: true, onClick: () => onDelete(f.id) },
                  ]} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && <Empty icon={Inbox} title="No forms found" text="Try another search or status." />}
      </div>
    </div>
  )
}

/* ---------------- Submissions ---------------- */
export function Submissions({ form, onEdit }) {
  const [q, setQ] = useState('')
  const all = SUBMISSIONS.slice(0, Math.min(10, form.count))
  const rows = all.filter((r) => r.join(' ').toLowerCase().includes(q.toLowerCase()))
  return (
    <div className="content">
      <div className="toolbar">
        <label className="search"><Search size={16} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" aria-label="Search submissions" /></label>
        <span className="t-sm muted d-only">{form.count > all.length ? `Latest ${all.length} of ${form.count.toLocaleString('en-US')}` : `${all.length} submissions`}</span>
        <button className="btn btn-outline ml-auto" onClick={onEdit}><Pencil size={16} />Edit Form Field</button>
      </div>
      <div className="card table-wrap">
        <table className="table">
          <thead><tr><th>Company Name</th><th>Email Address</th><th>Project Description</th><th>Project Timeline</th><th>Budget Range</th><th aria-label="Actions" /></tr></thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                <td className="medium" data-label="Company">{r[0]}</td><td data-label="Email">{r[1]}</td><td className="cell-wrap" data-label="Project">{r[2]}</td>
                <td data-label="Timeline">{r[3]}</td><td data-label="Budget">{r[4]}</td>
                <td className="cell-act"><Menu label="Submission actions" trigger={(p) => <button className="icon-btn ghost sm" onClick={p.toggle} aria-label={p['aria-label']}><MoreHorizontal size={16} /></button>} items={[
                  { label: 'Copy email', icon: Copy, onClick: () => navigator.clipboard?.writeText(r[1]) },
                ]} /></td>
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && <Empty icon={Inbox} title="No submissions yet" text="Publish the form and share it. New entries will appear here." />}
      </div>
    </div>
  )
}

/* ---------------- New form modal ---------------- */
export function NewFormModal({ liked, onLike, onClose, onCreate }) {
  const { items, bar } = useTemplateFilter(FORM_TEMPLATES.map((t) => ({ ...t, color: COLORS[t.id] })))
  return (
    <Modal onClose={onClose} className="modal-xl" label="Create new form">
      <div className="modal-head"><h2>Create New Form</h2><CloseBtn onClick={onClose} /></div>
      <div className="modal-filters">{bar}</div>
      <div className="modal-body">
        <TemplateGrid kind="form" items={items} liked={liked} onLike={onLike} onOpen={(t) => onCreate(t.name)} onScratch={() => onCreate('Untitled Form')} />
        {!items.length && <Empty title="No templates found" />}
      </div>
    </Modal>
  )
}

/* ---------------- Editor ---------------- */
const LAYERS = [['section', 'Section', Square, 0], ['container', 'Container', LayoutPanelTop, 1], ['grid', 'Grid', Grid3x3, 2], ['heading', 'Heading', Heading, 3], ['paragraph', 'Paragraph', Type, 3], ['button', 'Button', RectangleHorizontal, 3]]
const COMPONENTS = [
  ['Spacer', MoveVertical], ['Divider', Minus], ['Rich Text', AlignLeft], ['Image', Image], ['Video', Video], ['Embed', Code], ['Form Block', FormInput],
  ['Text Field', TextCursorInput, 'text'], ['List', List], ['Link', Link], ['Checkbox', CheckSquare, 'checkbox'], ['Radio Group', CircleDot, 'radio'],
  ['Dropdown', ChevronDown, 'select'], ['File Upload', Upload, 'file'], ['Submit Button', Send],
]
const fieldIcon = { text: TextCursorInput, email: TextCursorInput, select: ChevronDown, textarea: AlignLeft, checkbox: CheckSquare, radio: CircleDot, file: Upload }

function FormPreview({ doc, sel, onSel, phone, interactive, onSubmit }) {
  const [vals, setVals] = useState({})
  const S = (id) => ({ className: `pv-el ${sel === id ? 'sel' : ''}`, onClick: interactive ? undefined : (e) => { e.stopPropagation(); onSel(id) } })
  return (
    <form className={`pv ${phone ? 'pv-phone' : ''}`} style={{ '--accent': doc.accent }} onSubmit={(e) => { e.preventDefault(); onSubmit?.(vals) }}>
      <div className="pv-nav"><b><img src="/brand/planly.svg" alt="" width={16} />Arunika</b>{!phone && <span>Home · Services · Product · Contact</span>}</div>
      <div {...S('heading')}><h4 className="pv-h">{doc.heading}</h4></div>
      <div {...S('paragraph')}><p className="pv-p">{doc.paragraph}</p></div>
      <div className="pv-grid">
        {doc.fields.map((f) => {
          const I = interactive
          const common = { className: 'pv-input', value: I ? (vals[f.id] ?? '') : f.value, readOnly: !I, required: I && f.required, onChange: (e) => setVals((v) => ({ ...v, [f.id]: e.target.value })), placeholder: I ? f.label : undefined, 'aria-label': f.label }
          return (
            <div key={f.id} {...S(f.id)} data-half={!phone && f.half ? '' : undefined}>
              <label className="pv-label">{f.label}{f.required && <span className="tx-red"> *</span>}</label>
              {f.type === 'textarea' ? <textarea rows={phone ? 4 : 3} {...common} />
                : f.type === 'select' ? <select {...common} disabled={!I}>{(f.options || ['Option 1', 'Option 2']).map((o) => <option key={o}>{o}</option>)}</select>
                : f.type === 'checkbox' ? <label className="pv-check"><input type="checkbox" disabled={!I} /> {f.value || 'I agree to be contacted'}</label>
                : f.type === 'radio' ? <div className="pv-check">{['Option A', 'Option B'].map((o) => <label key={o}><input type="radio" name={f.id} disabled={!I} /> {o}</label>)}</div>
                : f.type === 'file' ? <div className="pv-file">Choose a file</div>
                : <input type={f.type === 'email' ? 'email' : 'text'} {...common} />}
            </div>
          )
        })}
      </div>
      <div {...S('button')}><button type={interactive ? 'submit' : 'button'} className="pv-btn">{doc.button}</button></div>
    </form>
  )
}

function Section({ title, open, onToggle, children }) {
  return (
    <div className="ins-sec">
      <button className="ins-head" onClick={onToggle} aria-expanded={open}><span>{title}</span>{open ? <ChevronDown size={16} /> : <ChevronRight size={16} />}</button>
      {open && <div className="ins-body">{children}</div>}
    </div>
  )
}

export function FormEditor({ form, onExit, onSave, onPublish }) {
  const toast = useToast()
  const [doc, setDoc] = useState(() => form.doc || { heading: 'Contact Our Team', paragraph: 'Tell us about your project and we will get back to you within one business day.', button: 'Send Quote', accent: '#09090B', fields: FORM_FIELDS.map((f) => ({ ...f })) })
  const [sel, setSel] = useState('heading')
  const [side, setSide] = useState('layers')
  const [open, setOpen] = useState({ layout: true, content: true })
  const [preview, setPreview] = useState(false)
  const [dir, setDir] = useState('col')
  const [justify, setJustify] = useState('start')
  const [gap, setGap] = useState(16)
  const [wrap, setWrap] = useState(true)
  const [view, setView] = useState('both')
  const [dirty, setDirty] = useState(false)
  const upd = (patch) => { setDoc((d) => ({ ...d, ...patch })); setDirty(true) }
  const field = doc.fields.find((f) => f.id === sel)
  const updField = (patch) => upd({ fields: doc.fields.map((f) => (f.id === sel ? { ...f, ...patch } : f)) })
  const addField = (label, type) => {
    const id = 'f' + Date.now()
    upd({ fields: [...doc.fields, { id, type, label: label === 'Text Field' ? 'New field' : label, value: '' }] })
    setSel(id)
    toast(`${label} added to the form`)
  }

  return (
    <div className="editor">
      <header className="ed-top">
        <button className="btn btn-outline sm" onClick={() => { if (dirty) onSave(doc); onExit() }}><LayoutDashboard size={16} />Dashboard</button>
        <h1 className="ed-title">{form.name}{dirty && <span className="t-xs muted"> · unsaved</span>}</h1>
        <div className="row gap-8">
          <button className="btn btn-outline sm" onClick={() => setPreview(true)}><Play size={14} />Preview</button>
          <button className="btn btn-outline sm d-only-flex" onClick={() => { onSave(doc); setDirty(false); toast('Form saved') }}><Save size={14} />Save</button>
          <button className="btn btn-primary sm" onClick={() => { onPublish(doc); setDirty(false) }}><Share2 size={14} />Publish</button>
        </div>
      </header>
      <div className="ed-body">
        <aside className="ed-left">
          <div className="seg seg-full">
            <button className={side === 'layers' ? 'on' : ''} onClick={() => setSide('layers')}>Layers</button>
            <button className={side === 'components' ? 'on' : ''} onClick={() => setSide('components')}>Components</button>
          </div>
          <div className="ed-page"><span>Home</span><button className="icon-btn ghost xs" onClick={() => toast('One page per form in this demo')} aria-label="Add page"><PlusIcon size={14} /></button></div>
          {side === 'layers' ? (
            <ul className="layers">
              {LAYERS.map(([id, label, I, d]) => (
                <li key={id}><button className={`layer ${sel === id ? 'on' : ''}`} style={{ paddingLeft: 8 + d * 14 }} onClick={() => setSel(['section', 'container', 'grid'].includes(id) ? id : id)}>
                  {d < 3 && <ChevronDown size={12} />}<I size={14} />{label}</button></li>
              ))}
              {doc.fields.map((f) => {
                const I = fieldIcon[f.type] || TextCursorInput
                return <li key={f.id}><button className={`layer ${sel === f.id ? 'on' : ''}`} style={{ paddingLeft: 50 }} onClick={() => setSel(f.id)}><I size={14} />{f.label}</button></li>
              })}
            </ul>
          ) : (
            <div className="comp-grid">
              {COMPONENTS.map(([label, I, type]) => (
                <button key={label} className="comp" onClick={() => type ? addField(label, type) : toast(`${label} blocks are shown for reference in this demo`)}>
                  <I size={16} /><span>{label}</span>
                </button>
              ))}
            </div>
          )}
        </aside>

        <main className="ed-canvas" onClick={() => setSel('section')}>
          <div className="seg ed-view m-only-flex" onClick={(e) => e.stopPropagation()}>
            <button className={view !== 'phone' ? 'on' : ''} onClick={() => setView('desktop')}><Monitor size={14} />Desktop</button>
            <button className={view === 'phone' ? 'on' : ''} onClick={() => setView('phone')}><Smartphone size={14} />Phone</button>
          </div>
          <div className={`ed-frames view-${view}`}>
            <div className="ed-frame ed-desktop">
              <div className="ed-bp"><span className="row gap-8"><Play size={12} className="bp-ico" />Desktop <span className="muted">1200</span></span><span>Breakpoint</span></div>
              <FormPreview doc={doc} sel={sel} onSel={setSel} />
            </div>
            <div className="ed-frame ed-phone">
              <div className="ed-bp"><span className="row gap-8"><Play size={12} className="bp-ico" />Phone <span className="muted">430</span></span><span>Breakpoint</span></div>
              <FormPreview doc={doc} sel={sel} onSel={setSel} phone />
            </div>
          </div>
        </main>

        <aside className="ed-right">
          <p className="t-xs muted ed-selected">Selected: <b>{field ? field.label : LAYERS.find((l) => l[0] === sel)?.[1]}</b></p>
          <Section title="Content" open={open.content} onToggle={() => setOpen((o) => ({ ...o, content: !o.content }))}>
            {field ? (
              <>
                <label className="field sm"><span>Label</span><input className="input sm" value={field.label} onChange={(e) => updField({ label: e.target.value })} /></label>
                <label className="field sm"><span>Placeholder value</span><input className="input sm" value={field.value} onChange={(e) => updField({ value: e.target.value })} /></label>
                <label className="toggle-row"><span>Required</span><input type="checkbox" checked={!!field.required} onChange={(e) => updField({ required: e.target.checked })} /></label>
                <label className="toggle-row"><span>Half width</span><input type="checkbox" checked={!!field.half} onChange={(e) => updField({ half: e.target.checked })} /></label>
                <button className="btn btn-outline sm danger" onClick={() => { upd({ fields: doc.fields.filter((f) => f.id !== sel) }); setSel('heading') }}><Trash2 size={14} />Remove field</button>
              </>
            ) : sel === 'heading' || sel === 'paragraph' || sel === 'button' ? (
              <label className="field sm"><span>Text</span>
                {sel === 'paragraph' ? <textarea className="input sm" rows={3} value={doc.paragraph} onChange={(e) => upd({ paragraph: e.target.value })} />
                  : <input className="input sm" value={doc[sel]} onChange={(e) => upd({ [sel]: e.target.value })} />}
              </label>
            ) : <p className="t-xs muted">Pick a heading, text, button or field to edit its content.</p>}
            <div className="field sm"><span>Accent color</span>
              <div className="swatches">{['#09090B', '#4F46E5', '#0F766E', '#DC2626', '#EA580C'].map((c) => (
                <button key={c} className={`swatch ${doc.accent === c ? 'on' : ''}`} style={{ background: c }} onClick={() => upd({ accent: c })} aria-label={`Accent ${c}`} />
              ))}</div>
            </div>
          </Section>
          <Section title="Layout" open={open.layout} onToggle={() => setOpen((o) => ({ ...o, layout: !o.layout }))}>
            <div className="ins-row"><span>Display Type</span><span className="input sm fake-select">Flex <ChevronDown size={14} /></span></div>
            <div className="ins-row"><span>Direction</span>
              <div className="seg seg-sm">
                <button className={dir === 'col' ? 'on' : ''} onClick={() => setDir('col')} aria-label="Vertical"><ArrowDown size={14} /></button>
                <button className={dir === 'row' ? 'on' : ''} onClick={() => setDir('row')} aria-label="Horizontal"><ArrowRight size={14} /></button>
              </div>
            </div>
            <div className="ins-row col"><span>Justify Content</span>
              <div className="seg seg-sm seg-full">
                {[['start', AlignStartVertical], ['center', AlignCenterVertical], ['end', AlignEndVertical]].map(([k, I]) => (
                  <button key={k} className={justify === k ? 'on' : ''} onClick={() => setJustify(k)} aria-label={`Justify ${k}`}><I size={14} /></button>
                ))}
              </div>
            </div>
            <div className="ins-row"><span>Gap (px)</span><input className="input sm w-64" type="number" value={gap} onChange={(e) => setGap(e.target.value)} /></div>
            <div className="ins-row"><span>Wrap</span>
              <div className="seg seg-sm"><button className={wrap ? 'on' : ''} onClick={() => setWrap(true)}>Yes</button><button className={!wrap ? 'on' : ''} onClick={() => setWrap(false)}>No</button></div>
            </div>
          </Section>
          {['Position', 'Size & Spacing', 'Typography', 'Background', 'Borders & Corners', 'Effects', 'Advanced'].map((s) => (
            <Section key={s} title={s} open={!!open[s]} onToggle={() => setOpen((o) => ({ ...o, [s]: !o[s] }))}>
              <p className="t-xs muted">{s} controls are part of the full design. In this demo, try Content and Layout above.</p>
            </Section>
          ))}
        </aside>
      </div>

      {preview && (
        <Modal onClose={() => setPreview(false)} className="modal-md" label="Form preview">
          <div className="modal-head"><h2 className="row gap-8"><Gauge size={16} />Preview</h2><CloseBtn onClick={() => setPreview(false)} /></div>
          <div className="modal-body pv-modal">
            <FormPreview doc={doc} interactive phone={window.innerWidth < 768} onSubmit={() => { setPreview(false); toast('Test submission sent. It is not saved in this demo.') }} />
          </div>
        </Modal>
      )}
    </div>
  )
}
