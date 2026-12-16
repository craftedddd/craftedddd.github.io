import { useCallback, useMemo, useState } from 'react'
import { Globe, List, LayoutGrid, GanttChartSquare, Search, ListFilter, Plus, UserPlus, Sparkles, SlidersHorizontal, MoreHorizontal, ArrowUpDown, Calendar, Eye, Trash2, CheckCheck, ArrowRight, X, FolderOpen } from 'lucide-react'
import { PEOPLE, TEAMS, MEETINGS, TODAY, TEAM_MEMBERS } from '../data/seed'
import { Avatar, AvatarStack, StatusBadge, Priority, Checkbox, Menu, Empty, useOutside, useToast, STATUS, STATUS_KEYS, PRIORITY, fmt, fmtShort, dayNum } from './ui'
import { ActivityList, MONTHS, pct } from './Dashboard'

/* ---------------- Charts ---------------- */
const SEG_COLORS = ['#F97316', '#2563EB', '#A855F7', '#22C55E']
function Donut({ values, colors, size = 200, stroke = 18, children }) {
  const total = values.reduce((a, b) => a + b, 0) || 1
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, gap = stroke * 1.1
  let off = 0
  return (
    <div className="donut" style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} aria-hidden="true">
        {values.map((v, i) => {
          const len = Math.max(0, (v / total) * c - gap)
          const el = <circle key={i} cx={size / 2} cy={size / 2} r={r} fill="none" stroke={colors[i]} strokeWidth={stroke} strokeLinecap="round"
            strokeDasharray={`${len} ${c}`} strokeDashoffset={-off} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
          off += (v / total) * c
          return el
        })}
      </svg>
      <div className="donut-center">{children}</div>
    </div>
  )
}

function BarChart({ groups }) {
  const [hover, setHover] = useState(null)
  const top = Math.max(9, ...groups.flatMap((g) => g.values))
  const step = top <= 45 ? Math.ceil(top / 9) : Math.ceil(top / 9 / 5) * 5
  const max = step * 9
  return (
    <div className="bars">
      <div className="bars-y">{[...Array(10)].map((_, i) => <span key={i}>{(9 - i) * step}</span>)}</div>
      <div className="bars-plot">
        {[...Array(10)].map((_, i) => <i key={i} className="bars-line" style={{ top: (i / 9) * 100 + '%' }} />)}
        {groups.map((g, gi) => (
          <div key={g.name} className={`bars-group ${hover === gi ? 'hover' : ''}`} onMouseEnter={() => setHover(gi)} onMouseLeave={() => setHover(null)}
            onClick={() => setHover(hover === gi ? null : gi)} tabIndex={0} onFocus={() => setHover(gi)} onBlur={() => setHover(null)}
            aria-label={`${g.name}: ${g.values.map((v, i) => `${STATUS[STATUS_KEYS[i]].label} ${v}`).join(', ')}`}>
            <div className="bars-cols">
              {g.values.map((v, i) => <span key={i} style={{ height: Math.min(100, (v / max) * 100) + '%', background: SEG_COLORS[i] }} />)}
            </div>
            <span className="bars-label">{g.name}</span>
            {hover === gi && (
              <div className="bars-tip">
                {g.values.map((v, i) => <p key={i}><i style={{ background: SEG_COLORS[i] }} />{STATUS[STATUS_KEYS[i]].label}: {v}</p>)}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="legend">{STATUS_KEYS.map((k, i) => <span key={k}><i style={{ background: SEG_COLORS[i] }} />{STATUS[k].label}</span>)}</div>
    </div>
  )
}

function Overview({ project, tasks, activity, onOpenTask }) {
  const counts = (team) => {
    const base = project.base[team] || [0, 0, 0, 0]
    return STATUS_KEYS.map((k, i) => base[i] + tasks.filter((t) => t.team === team && t.status === k).length)
  }
  const groups = TEAMS.map((t) => ({ name: t, values: counts(t) }))
  const totals = STATUS_KEYS.map((_, i) => groups.reduce((a, g) => a + g.values[i], 0))
  const created = totals.reduce((a, b) => a + b, 0)
  const hours = TEAMS.map((t) => (project.hours[t] || 0) + tasks.filter((x) => x.team === t).reduce((a, x) => a + x.hours, 0))
  const totalH = hours.reduce((a, b) => a + b, 0)
  const acts = activity.filter((a) => a.project === project.id)
  return (
    <div className="ov-grid">
      <section className="card ov-a">
        <div className="card-head"><h3>Project Overview</h3></div>
        <div className="card-body ov-donut">
          <Donut values={totals} colors={SEG_COLORS}><b className="t-2xl">{created}</b><span className="muted">Task Created</span></Donut>
          <ul className="kv">{STATUS_KEYS.map((k, i) => <li key={k}><span><i style={{ background: SEG_COLORS[i] }} />{STATUS[k].label}</span><b>{totals[i]}</b></li>)}</ul>
        </div>
      </section>
      <section className="card ov-b">
        <div className="card-head"><h3>Group/Team Summary</h3></div>
        <div className="card-body"><BarChart groups={groups} /></div>
      </section>
      <section className="card ov-c">
        <div className="card-head"><h3>Workload</h3></div>
        <div className="card-body ov-donut">
          <Donut values={hours} colors={['#F97316', '#2563EB', '#22C55E']}><b className="t-2xl">{totalH}h</b><span className="muted">Estimated Time</span></Donut>
          <ul className="kv">{TEAMS.map((t, i) => <li key={t}><span><i style={{ background: ['#F97316', '#2563EB', '#22C55E'][i] }} />{t}</span><b>{hours[i]}h</b></li>)}</ul>
        </div>
      </section>
      <section className="card ov-d">
        <div className="card-head"><h3>Recent Activities</h3></div>
        <div className="card-body scroll-y"><ActivityList items={acts} limit={20} /></div>
      </section>
      <section className="card ov-e">
        <div className="card-head"><h3>Scheduled Meetings</h3></div>
        <div className="card-body scroll-y">
          <ul className="meetings">
            {MEETINGS.map((m) => (
              <li key={m.title}><div><p className="medium">{m.title}</p><p className="t-xs muted"><Calendar size={12} />{m.when}</p></div><AvatarStack ids={m.people} size={24} max={2} /></li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}

/* ---------------- Filter popover ---------------- */
function FilterPop({ filter, setFilter, members }) {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const ref = useOutside(open, close)
  const count = filter.status.length + filter.priority.length + filter.people.length
  const tog = (key, v) => setFilter((f) => ({ ...f, [key]: f[key].includes(v) ? f[key].filter((x) => x !== v) : [...f[key], v] }))
  return (
    <div className="pop-wrap" ref={ref}>
      <button className={`btn btn-outline ${count ? 'has-count' : ''}`} onClick={() => setOpen(!open)} aria-expanded={open}>
        <ListFilter size={16} />Filter{count > 0 && <span className="count">{count}</span>}
      </button>
      {open && (
        <div className="pop filter-pop" role="dialog" aria-label="Filter tasks">
          <p className="t-xs muted semibold">Status</p>
          {STATUS_KEYS.map((k) => <label key={k} className="chk-row"><Checkbox checked={filter.status.includes(k)} onChange={() => tog('status', k)} label={STATUS[k].label} /><StatusBadge status={k} /></label>)}
          <p className="t-xs muted semibold">Priority</p>
          {Object.keys(PRIORITY).map((k) => <label key={k} className="chk-row"><Checkbox checked={filter.priority.includes(k)} onChange={() => tog('priority', k)} label={PRIORITY[k]} /><Priority level={k} /></label>)}
          <p className="t-xs muted semibold">Assignee</p>
          {members.map((m) => <label key={m} className="chk-row"><Checkbox checked={filter.people.includes(m)} onChange={() => tog('people', m)} label={PEOPLE[m].name} /><Avatar id={m} size={20} />{PEOPLE[m].name}</label>)}
          <button className="btn btn-ghost sm" disabled={!count} onClick={() => setFilter({ status: [], priority: [], people: [] })}>Clear filters</button>
        </div>
      )}
    </div>
  )
}

/* ---------------- List ---------------- */
function ListView({ tasks, showTeam, codeOf, onOpenTask, onUpdateTask, onDeleteTask }) {
  const [sort, setSort] = useState(null)
  const [sel, setSel] = useState([])
  const rows = useMemo(() => sort ? [...tasks].sort((a, b) => a.title.localeCompare(b.title) * (sort === 'asc' ? 1 : -1)) : tasks, [tasks, sort])
  const all = rows.length > 0 && sel.length === rows.length
  const toggle = (id) => setSel((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id])
  return (
    <>
      {sel.length > 0 && (
        <div className="bulk" role="region" aria-label="Bulk actions">
          <span className="semibold">{sel.length} selected</span>
          <button className="btn btn-outline sm" onClick={() => { sel.forEach((id) => onUpdateTask(id, { status: 'done' }, true)); setSel([]) }}><CheckCheck size={14} />Mark as done</button>
          <button className="btn btn-outline sm danger" onClick={() => { sel.forEach((id) => onDeleteTask(id, true)); setSel([]) }}><Trash2 size={14} />Delete</button>
          <button className="icon-btn ghost sm ml-auto" onClick={() => setSel([])} aria-label="Clear selection"><X size={16} /></button>
        </div>
      )}
      <div className="card table-wrap">
        <table className="table table-list table-tasks">
          <thead><tr>
            <th className="cell-cbx"><Checkbox checked={all} indeterminate={sel.length > 0 && !all} onChange={() => setSel(all ? [] : rows.map((r) => r.id))} label="Select all tasks" /></th>
            <th><button className="th-sort" onClick={() => setSort(sort === 'asc' ? 'desc' : 'asc')} aria-label="Sort by task name">Task Name <ArrowUpDown size={14} /></button></th>
            <th>Assignee</th>{showTeam && <th>Team</th>}<th>Due Date</th><th>Status</th><th>Priority</th><th>Estimated Time</th><th aria-label="Actions" />
          </tr></thead>
          <tbody>
            {rows.map((t) => (
              <tr key={t.id} className={`row-click ${sel.includes(t.id) ? 'selected' : ''}`} onClick={() => onOpenTask(t.id)} tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && onOpenTask(t.id)}>
                <td className="cell-cbx"><Checkbox checked={sel.includes(t.id)} onChange={() => toggle(t.id)} label={`Select ${t.title}`} /></td>
                <td className="medium cell-title" data-label="Task">{t.title}<span className="t-xs muted m-only">{codeOf(t)}</span></td>
                <td data-label="Assignee"><Avatar id={t.assignees[0]} size={32} /></td>
                {showTeam && <td data-label="Team">{t.team}</td>}
                <td data-label="Due">{fmt(t.due)}</td>
                <td data-label="Status"><StatusBadge status={t.status} /></td>
                <td data-label="Priority"><Priority level={t.priority} /></td>
                <td data-label="Estimate">{t.hours} hours</td>
                <td className="cell-act">
                  <Menu label={`Actions for ${t.title}`} trigger={(p) => <button className="icon-btn ghost sm" onClick={p.toggle} aria-label={p['aria-label']}><MoreHorizontal size={16} /></button>} items={[
                    { label: 'Open task', icon: Eye, onClick: () => onOpenTask(t.id) },
                    ...STATUS_KEYS.filter((k) => k !== t.status).map((k) => ({ label: `Move to ${STATUS[k].label}`, icon: ArrowRight, onClick: () => onUpdateTask(t.id, { status: k }) })),
                    '-',
                    { label: 'Delete task', icon: Trash2, danger: true, onClick: () => onDeleteTask(t.id) },
                  ]} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && <Empty icon={FolderOpen} title="No tasks match" text="Try another search or clear the filters." />}
      </div>
    </>
  )
}

/* ---------------- Board ---------------- */
function BoardView({ tasks, onOpenTask, onUpdateTask, onAdd }) {
  const [drag, setDrag] = useState(null)
  const [over, setOver] = useState(null)
  return (
    <div className="board">
      {STATUS_KEYS.map((k) => {
        const col = tasks.filter((t) => t.status === k)
        return (
          <div key={k} className={`board-col ${over === k ? 'over' : ''}`}
            onDragOver={(e) => { e.preventDefault(); setOver(k) }} onDragLeave={() => setOver(null)}
            onDrop={(e) => { e.preventDefault(); if (drag) onUpdateTask(drag, { status: k }); setDrag(null); setOver(null) }}>
            <div className="board-head">
              <span><i style={{ background: STATUS[k].dot }} />{STATUS[k].col}<span className="muted t-xs">{col.length}</span></span>
              <button className="icon-btn sm" onClick={() => onAdd({ status: k })} aria-label={`Add task to ${STATUS[k].label}`}><Plus size={14} /></button>
            </div>
            <div className="board-list">
              {col.map((t) => (
                <article key={t.id} className={`card task-card ${drag === t.id ? 'dragging' : ''}`} draggable
                  onDragStart={(e) => { setDrag(t.id); e.dataTransfer.effectAllowed = 'move' }} onDragEnd={() => { setDrag(null); setOver(null) }}
                  onClick={() => onOpenTask(t.id)} tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && onOpenTask(t.id)}>
                  <div className="row gap-8"><StatusBadge status={t.status} /><Priority level={t.priority} />
                    <Menu className="ml-auto" label={`Move ${t.title}`} trigger={(p) => <button className="icon-btn ghost xs" onClick={p.toggle} aria-label={p['aria-label']}><MoreHorizontal size={14} /></button>}
                      items={STATUS_KEYS.filter((s) => s !== t.status).map((s) => ({ label: `Move to ${STATUS[s].label}`, icon: ArrowRight, onClick: () => onUpdateTask(t.id, { status: s }) }))} />
                  </div>
                  <p className="semibold clamp-1">{t.title}</p>
                  <p className="t-xs muted">{t.team}</p>
                  <p className="t-xs muted row gap-4"><Calendar size={14} />{fmt(t.due)}</p>
                  <p className="row gap-8 t-xs medium"><Avatar id={t.assignees[0]} size={24} />{PEOPLE[t.assignees[0]].name}</p>
                </article>
              ))}
              {!col.length && <p className="board-empty muted t-xs">Drop a task here</p>}
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ---------------- Timeline ---------------- */
function TimelineView({ tasks, teams, onOpenTask }) {
  const full = ['January', 'February', 'March', 'April', 'May', 'June']
  return (
    <div className="gantt-wrap">
      <div className="gantt">
        <div className="gantt-head"><span>Task</span><div className="gantt-months">{full.map((m) => <span key={m}>{m}</span>)}</div></div>
        {teams.map((team) => {
          const rows = tasks.filter((t) => t.team === team)
          if (!rows.length) return null
          return (
            <div key={team}>
              <div className="gantt-group">{team}</div>
              {rows.map((t) => (
                <div key={t.id} className="gantt-row">
                  <button className="gantt-name" onClick={() => onOpenTask(t.id)}>{t.title}</button>
                  <div className="gantt-track">
                    <i className="gantt-today" style={{ left: pct(TODAY) + '%' }} />
                    <button className={`gantt-bar st-bar-${t.status}`} style={{ left: pct(t.start) + '%', width: Math.max(2, pct(t.due) - pct(t.start)) + '%' }}
                      onClick={() => onOpenTask(t.id)} title={`${t.title}: ${fmt(t.start)} to ${fmt(t.due)}`} aria-label={`${t.title}, ${fmt(t.start)} to ${fmt(t.due)}`} />
                  </div>
                </div>
              ))}
            </div>
          )
        })}
        {!tasks.length && <Empty title="No tasks to plot" />}
      </div>
    </div>
  )
}

/* ---------------- Page ---------------- */
export default function ProjectView({ project, team, tab, setTab, tasks, activity, codeOf, onOpenTask, onUpdateTask, onDeleteTask, onAdd, onInvite }) {
  const toast = useToast()
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState({ status: [], priority: [], people: [] })
  const [ai, setAi] = useState(false)
  const closeAi = useCallback(() => setAi(false), [])
  const aiRef = useOutside(ai, closeAi)
  const scoped = tasks.filter((t) => t.project === project.id && (!team || t.team === team))
  const shown = scoped.filter((t) => (!q || t.title.toLowerCase().includes(q.toLowerCase()))
    && (!filter.status.length || filter.status.includes(t.status))
    && (!filter.priority.length || filter.priority.includes(t.priority))
    && (!filter.people.length || t.assignees.some((a) => filter.people.includes(a))))
  const members = team ? TEAM_MEMBERS[team] : [...new Set(scoped.flatMap((t) => t.assignees))]
  const tabs = [...(team ? [] : [['overview', 'Overview', Globe]]), ['list', 'List', List], ['board', 'Board', LayoutGrid], ['timeline', 'Timeline', GanttChartSquare]]

  const today = dayNum(TODAY)
  const dueWeek = scoped.filter((t) => t.status !== 'done' && dayNum(t.due) >= today && dayNum(t.due) <= today + 7)
  const late = scoped.filter((t) => t.status !== 'done' && dayNum(t.due) < today)

  return (
    <>
      <div className="tabs-bar">
        <div className="tabs" role="tablist">
          {tabs.map(([k, l, I]) => (
            <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}><I size={16} />{l}</button>
          ))}
        </div>
        <div className="tabs-actions">
          <AvatarStack ids={members.slice(0, 3)} size={32} />
          <button className="btn btn-outline sm invite-btn" onClick={onInvite} aria-label="Invite people"><UserPlus size={16} /><span className="d-only">Invite</span></button>
          <div className="pop-wrap" ref={aiRef}>
            <button className="icon-btn" onClick={() => setAi(!ai)} aria-label="AI summary" aria-expanded={ai}><Sparkles size={16} /></button>
            {ai && (
              <div className="pop ai-pop" role="dialog" aria-label="AI summary">
                <p className="semibold row gap-8"><Sparkles size={16} className="tx-primary" />Summary of {team || project.name}</p>
                <ul>
                  <li><b>{scoped.filter((t) => t.status === 'done').length}</b> of {scoped.length} tracked tasks are done.</li>
                  <li><b>{dueWeek.length}</b> due in the next 7 days{dueWeek[0] ? `, starting with “${dueWeek[0].title}”` : ''}.</li>
                  <li><b>{scoped.filter((t) => t.status === 'review').length}</b> waiting for review.</li>
                  {late.length > 0 && <li className="tx-red"><b>{late.length}</b> past due: {late.map((t) => t.title).join(', ')}.</li>}
                </ul>
                <p className="t-xs muted">Generated from the tasks in this demo.</p>
              </div>
            )}
          </div>
          <button className="icon-btn d-only-flex" onClick={() => toast('Project settings are not part of this demo')} aria-label="Project settings"><SlidersHorizontal size={16} /></button>
        </div>
      </div>

      {tab === 'overview' && !team ? (
        <div className="content"><Overview project={project} tasks={scoped} activity={activity} onOpenTask={onOpenTask} /></div>
      ) : (
        <div className={`content ${tab === 'board' ? 'content-board' : ''} ${tab === 'timeline' ? 'content-flush' : ''}`}>
          <div className="toolbar">
            <label className="search"><Search size={16} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" aria-label="Search tasks" /></label>
            <FilterPop filter={filter} setFilter={setFilter} members={members} />
            <button className="btn btn-primary ml-auto" onClick={() => onAdd(team ? { team } : {})}><Plus size={16} />New Task</button>
          </div>
          {tab === 'list' && <ListView tasks={shown} showTeam codeOf={codeOf} onOpenTask={onOpenTask} onUpdateTask={onUpdateTask} onDeleteTask={onDeleteTask} />}
          {tab === 'board' && <BoardView tasks={shown} onOpenTask={onOpenTask} onUpdateTask={onUpdateTask} onAdd={(p) => onAdd({ ...p, ...(team ? { team } : {}) })} />}
          {tab === 'timeline' && <TimelineView tasks={shown} teams={team ? [team] : TEAMS} onOpenTask={onOpenTask} />}
        </div>
      )}
    </>
  )
}
