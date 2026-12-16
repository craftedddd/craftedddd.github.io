import { useRef, useState } from 'react'
import { Calendar, UploadCloud, FileText, Download, Trash2, Pencil, CheckCheck, RotateCcw, Paperclip } from 'lucide-react'
import { PEOPLE, TEAMS, TEAM_MEMBERS, TODAY } from '../data/seed'
import { Avatar, StatusBadge, Priority, Select, Drawer, CloseBtn, useToast, STATUS, STATUS_KEYS, PRIORITY, fmt } from './ui'

const peopleOpts = (team) => (team ? TEAM_MEMBERS[team] : Object.keys(PEOPLE)).map((id) => ({ value: id, label: PEOPLE[id].name }))

export function TaskForm({ initial, projects, onCancel, onSave, title }) {
  const toast = useToast()
  const [f, setF] = useState(() => ({
    title: '', project: 'harbor', team: 'UI & UX Designer', assignee: '', status: 'todo', priority: 'medium',
    start: TODAY, due: '', hours: 8, notes: '', files: [], ...initial,
  }))
  const [err, setErr] = useState({})
  const fileRef = useRef(null)
  const set = (k) => (v) => {
    setF((s) => ({ ...s, [k]: v?.target ? v.target.value : v }))
    setErr((e) => (e[k] ? { ...e, [k]: undefined } : e))
  }
  const save = () => {
    const e = {}
    if (!f.title.trim()) e.title = 'Give the task a name'
    if (!f.assignee) e.assignee = 'Pick who owns this task'
    if (!f.due) e.due = 'Pick a due date'
    else if (f.due < f.start) e.due = 'Due date is before the start date'
    setErr(e)
    if (Object.keys(e).length) return
    onSave({ ...f, title: f.title.trim(), hours: Number(f.hours) || 0 })
  }
  const addFiles = (list) => {
    const big = [...list].find((x) => x.size > 10 * 1024 * 1024)
    if (big) { toast(`${big.name} is over 10 MB`); return }
    setF((s) => ({ ...s, files: [...s.files, ...[...list].map((x) => x.name)] }))
  }

  return (
    <>
      <div className="drawer-head"><h2>{title}</h2><CloseBtn onClick={onCancel} /></div>
      <div className="drawer-body form">
        <label className="field"><span>Task Name</span>
          <input className={`input ${err.title ? 'invalid' : ''}`} value={f.title} onChange={set('title')} placeholder="Name Task" autoFocus aria-invalid={!!err.title} />
          {err.title && <small className="err">{err.title}</small>}
        </label>
        {!initial?.lockProject && (
          <div className="field"><span>Project</span>
            <Select label="Project" value={f.project} onChange={set('project')} options={projects.map((p) => ({ value: p.id, label: p.name }))} />
          </div>
        )}
        <div className="field-row">
          <div className="field"><span>Team</span>
            <Select label="Team" value={f.team} onChange={(v) => setF((s) => ({ ...s, team: v, assignee: TEAM_MEMBERS[v].includes(s.assignee) ? s.assignee : '' }))} options={TEAMS.map((t) => ({ value: t, label: t }))} />
          </div>
          <div className="field"><span>Assigned To</span>
            <Select label="Assign to a user" value={f.assignee} onChange={set('assignee')} options={peopleOpts(f.team)}
              render={(o) => <span className="row gap-8"><Avatar id={o.value} size={20} />{o.label}</span>} className={err.assignee ? 'invalid' : ''} />
            {err.assignee && <small className="err">{err.assignee}</small>}
          </div>
        </div>
        <div className="field-row">
          <div className="field"><span>Status</span>
            <Select label="Status" value={f.status} onChange={set('status')} options={STATUS_KEYS.map((k) => ({ value: k, label: STATUS[k].label }))}
              render={(o) => <span className="row gap-8"><i className="dot" style={{ background: STATUS[o.value].dot }} />{o.label}</span>} />
          </div>
          <div className="field"><span>Priority</span>
            <Select label="Priority" value={f.priority} onChange={set('priority')} options={Object.keys(PRIORITY).map((k) => ({ value: k, label: PRIORITY[k] }))} render={(o) => <Priority level={o.value} />} />
          </div>
        </div>
        <div className="field-row">
          <label className="field"><span>Start Date</span><input type="date" className="input" value={f.start} onChange={set('start')} /></label>
          <label className="field"><span>Due Date</span>
            <input type="date" className={`input ${err.due ? 'invalid' : ''}`} value={f.due} onChange={set('due')} aria-invalid={!!err.due} />
            {err.due && <small className="err">{err.due}</small>}
          </label>
        </div>
        <label className="field"><span>Estimated Time</span>
          <span className="input-group"><input type="number" min="0" className="input" value={f.hours} onChange={set('hours')} /><span className="addon">hours</span></span>
        </label>
        <label className="field"><span>Notes</span><textarea className="input" rows={3} value={f.notes} onChange={set('notes')} placeholder="Add any internal notes or context.." /></label>
        <div className="field"><span>Attached Files</span>
          <button type="button" className="dropzone" onClick={() => fileRef.current.click()}
            onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); addFiles(e.dataTransfer.files) }}>
            <UploadCloud size={20} /><span><b>Choose a file or drag & drop it here.</b><small className="muted">PDF, JPG or PNG, max 10 MB.</small></span>
          </button>
          <input ref={fileRef} type="file" hidden multiple accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => addFiles(e.target.files)} />
          {f.files.map((name, i) => (
            <div key={i} className="file-row">
              <span className="row gap-8 tx-blue"><Paperclip size={16} />{name}</span>
              <button className="btn btn-outline sm danger" onClick={() => setF((s) => ({ ...s, files: s.files.filter((_, j) => j !== i) }))}><Trash2 size={14} />Delete</button>
            </div>
          ))}
        </div>
      </div>
      <div className="drawer-foot">
        <button className="btn btn-outline" onClick={onCancel}>Cancel</button>
        <button className="btn btn-primary" onClick={save}>Save Task</button>
      </div>
    </>
  )
}

export function AddTaskDrawer({ preset, projects, onClose, onCreate }) {
  return (
    <Drawer onClose={onClose} label="Add new task">
      <TaskForm title="Add New Task" initial={preset} projects={projects} onCancel={onClose} onSave={(f) => { onCreate(f); onClose() }} />
    </Drawer>
  )
}

export function TaskDetailDrawer({ task, project, codeOf, projects, onClose, onUpdate, onDelete }) {
  const toast = useToast()
  const [edit, setEdit] = useState(false)
  const [confirm, setConfirm] = useState(false)
  if (!task) return null
  const owner = task.assignees[0]

  if (edit) {
    return (
      <Drawer onClose={onClose} label="Edit task">
        <TaskForm title="Edit Task" projects={projects} initial={{ ...task, assignee: owner, lockProject: true }} onCancel={() => setEdit(false)}
          onSave={(f) => { onUpdate(task.id, { title: f.title, team: f.team, assignees: [f.assignee, ...task.assignees.filter((a) => a !== f.assignee)], status: f.status, priority: f.priority, start: f.start, due: f.due, hours: f.hours, notes: f.notes, files: f.files }); setEdit(false); toast('Task updated') }} />
      </Drawer>
    )
  }

  return (
    <Drawer onClose={onClose} label={task.title}>
      <div className="drawer-head"><h2>{task.title}</h2><CloseBtn onClick={onClose} /></div>
      <div className="drawer-body">
        <section className="d-sec">
          <h3>Task Overview</h3>
          <dl className="kv-list">
            <dt>Status</dt><dd>
              <select className="inline-select" value={task.status} onChange={(e) => onUpdate(task.id, { status: e.target.value })} aria-label="Change status">
                {STATUS_KEYS.map((k) => <option key={k} value={k}>{STATUS[k].label}</option>)}
              </select>
              <StatusBadge status={task.status} />
            </dd>
            <dt>Priority</dt><dd><Priority level={task.priority} /></dd>
            <dt>Assigned To</dt><dd className="row gap-8"><Avatar id={owner} size={24} />{PEOPLE[owner].name}</dd>
            <dt>Project</dt><dd>{project?.name} · {codeOf(task)}</dd>
            <dt>Due Date</dt><dd>{fmt(task.due)}</dd>
            <dt>Estimated Time</dt><dd>{task.hours} Hours</dd>
            <dt>Last Updated</dt><dd>{task.updated}</dd>
          </dl>
        </section>
        <section className="d-sec">
          <h3>Notes</h3>
          <p className={task.notes ? '' : 'muted'}>{task.notes || 'No notes yet. Use Edit Task to add context for your team.'}</p>
        </section>
        <section className="d-sec">
          <h3>Attached Files</h3>
          {task.files.length ? task.files.map((f) => (
            <div key={f} className="file-row">
              <span className="row gap-8 tx-blue medium"><FileText size={16} />{f}</span>
              <button className="btn btn-outline sm" onClick={() => toast(`${f} is a placeholder file in this demo`)}><Download size={14} />Download</button>
            </div>
          )) : <p className="muted">No files attached.</p>}
        </section>
        <section className="d-sec">
          <h3>Status Log</h3>
          <ol className="log">
            {[...task.log].reverse().map((l, i) => (
              <li key={i}><Avatar id={l.who} size={40} /><div><p className="medium">{l.title}</p><p className="muted">{l.text}</p><p className="t-xs muted">{l.when}</p></div></li>
            ))}
            {!task.log.length && <li className="muted">No changes logged yet. Status changes will appear here.</li>}
          </ol>
        </section>
      </div>
      <div className="drawer-foot">
        {confirm ? (
          <div className="confirm">
            <span>Delete this task?</span>
            <button className="btn btn-outline sm" onClick={() => setConfirm(false)}>Keep</button>
            <button className="btn btn-danger sm" onClick={() => { onDelete(task.id); onClose() }}>Delete</button>
          </div>
        ) : (
          <>
            <button className="icon-btn danger-outline" onClick={() => setConfirm(true)} aria-label="Delete task"><Trash2 size={16} /></button>
            <button className="btn btn-outline grow" onClick={() => setEdit(true)}><Pencil size={16} />Edit Task</button>
            {task.status === 'done'
              ? <button className="btn btn-outline grow" onClick={() => onUpdate(task.id, { status: 'progress' })}><RotateCcw size={16} />Reopen</button>
              : <button className="btn btn-primary grow" onClick={() => onUpdate(task.id, { status: 'done' })}><CheckCheck size={16} />Mark as Done</button>}
          </>
        )}
      </div>
    </Drawer>
  )
}
