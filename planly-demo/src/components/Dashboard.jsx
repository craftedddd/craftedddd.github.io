import { useMemo, useState } from 'react'
import { Plus, Users, UserCog, MoreHorizontal, Eye, CheckCheck, Trash2 } from 'lucide-react'
import { PEOPLE, ME, TODAY } from '../data/seed'
import { Avatar, AvatarStack, ProjectLogo, StatusBadge, Select, Menu, Empty, fmtShort, dayNum } from './ui'

export const RANGE = { start: dayNum('2026-01-01'), end: dayNum('2026-07-01') }
export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
export const pct = (iso) => Math.max(0, Math.min(100, ((dayNum(iso) - RANGE.start) / (RANGE.end - RANGE.start)) * 100))

export function ActivityList({ items, limit }) {
  if (!items.length) return <Empty title="No activity yet" text="Updates from your team will show up here." />
  return (
    <ol className="activity">
      {items.slice(0, limit).map((a, i) => (
        <li key={i}>
          <Avatar id={a.who} size={40} />
          <div>
            <p className="semibold">{PEOPLE[a.who].name}</p>
            <p className="muted">{a.text.map(([t, c], j) => <span key={j} className={c ? `tx-${c}` : ''}>{t}</span>)}</p>
            <p className="t-xs muted">{a.when}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

export default function Dashboard({ projects, tasks, activity, codeOf, onOpenProject, onOpenTask, onNewProject, onUpdateTask, onDeleteTask, go }) {
  const [tab, setTab] = useState('today')
  const [filter, setFilter] = useState('all')
  const [moreTasks, setMoreTasks] = useState(false)
  const [moreAct, setMoreAct] = useState(false)
  const today = dayNum(TODAY)

  const mine = useMemo(() => tasks.filter((t) => t.assignees.includes(ME) && (filter === 'all' || t.project === filter)).filter((t) => {
    const s = dayNum(t.start), d = dayNum(t.due)
    if (tab === 'today') return s <= today && d >= today && t.status !== 'done' || (t.status === 'done' && d === today)
    if (tab === 'week') return s <= today + 6 && d >= today - 1
    return s > today
  }), [tasks, tab, filter, today])

  const proj = (id) => projects.find((p) => p.id === id)
  const recent = [...projects].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)).slice(0, 4)

  return (
    <div className="content dash">
      <section>
        <div className="sec-head">
          <h2>Recent Projects</h2>
          <button className="btn btn-primary" onClick={onNewProject}><Plus size={16} />New Project</button>
        </div>
        <div className="proj-cards">
          {recent.map((p) => (
            <button key={p.id} className="card proj-card" onClick={() => onOpenProject(p.id)}>
              <ProjectLogo project={p} size={40} />
              <span className="semibold pc-name">{p.name}</span>
              <span className="muted pc-desc">{p.desc}</span>
              <span className="muted pc-meta"><Users size={16} />{p.members} Members</span>
              <span className="muted pc-meta"><UserCog size={16} />{PEOPLE[p.owner || ME].name}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="card">
        <div className="card-head">
          <h3>My Tasks</h3>
          <button className="link-btn" onClick={() => setMoreTasks(!moreTasks)}>{moreTasks ? 'View Less' : 'View More'}</button>
        </div>
        <div className="card-body">
          <div className="toolbar">
            <div className="seg" role="tablist" aria-label="Task range">
              {[['today', 'Today'], ['week', 'This Week'], ['upcoming', 'Upcoming']].map(([k, l]) => (
                <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>
              ))}
            </div>
            <Select className="w-180" label="Project" value={filter} onChange={setFilter}
              options={[{ value: 'all', label: 'All Projects' }, ...projects.map((p) => ({ value: p.id, label: p.name }))]} />
          </div>
          <div className="table-wrap">
            <table className="table table-tasks table-dash">
              <thead><tr><th>Task List</th><th>Status</th><th>Assignee</th><th>Start Date</th><th>End Date</th><th aria-label="Actions" /></tr></thead>
              <tbody>
                {mine.slice(0, moreTasks ? 99 : 4).map((t) => (
                  <tr key={t.id} className="row-click" onClick={() => onOpenTask(t.id)} tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && onOpenTask(t.id)}>
                    <td className="cell-title" data-label="Task"><p className="medium">{t.title}</p><p className="t-xs muted">{codeOf(t)} • {proj(t.project)?.name}</p></td>
                    <td data-label="Status"><StatusBadge status={t.status} /></td>
                    <td data-label="Assignee"><AvatarStack ids={t.assignees} size={24} /></td>
                    <td data-label="Start">{fmtShort(t.start)}</td>
                    <td data-label="End">{fmtShort(t.due)}</td>
                    <td className="cell-act">
                      <Menu label={`Actions for ${t.title}`} trigger={(p) => <button className="icon-btn ghost sm" onClick={p.toggle} aria-label={p['aria-label']}><MoreHorizontal size={16} /></button>} items={[
                        { label: 'Open task', icon: Eye, onClick: () => onOpenTask(t.id) },
                        t.status !== 'done' && { label: 'Mark as done', icon: CheckCheck, onClick: () => onUpdateTask(t.id, { status: 'done' }) },
                        '-',
                        { label: 'Delete task', icon: Trash2, danger: true, onClick: () => onDeleteTask(t.id) },
                      ]} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!mine.length && <Empty title="Nothing here" text={tab === 'upcoming' ? 'No upcoming tasks for this filter.' : 'You are all caught up for this range.'} />}
          </div>
        </div>
      </section>

      <div className="dash-row">
        <section className="card">
          <div className="card-head">
            <h3>Recent Activities</h3>
            <button className="link-btn" onClick={() => setMoreAct(!moreAct)}>{moreAct ? 'View Less' : 'View More'}</button>
          </div>
          <div className="card-body"><ActivityList items={activity} limit={moreAct ? 50 : 5} /></div>
        </section>

        <section className="card">
          <div className="card-head">
            <h3>Timeline Overview</h3>
            <button className="link-btn" onClick={() => go({ page: 'project', project: 'harbor', tab: 'timeline' })}>View More</button>
          </div>
          <div className="tl-overview">
            <div className="tl-months">{MONTHS.map((m) => <span key={m}>{m}</span>)}</div>
            <div className="tl-area" style={{ minHeight: 32 + projects.length * 64 }}>
              <div className="tl-past" style={{ width: pct(TODAY) + '%' }} />
              {MONTHS.map((m, i) => <i key={m} className="tl-grid" style={{ left: (i / 6) * 100 + '%' }} />)}
              <div className="tl-today" style={{ left: pct(TODAY) + '%' }}><span>Feb 24</span></div>
              {projects.map((p, i) => (
                <button key={p.id} className="tl-bar" onClick={() => onOpenProject(p.id, 'timeline')}
                  style={{ left: pct(p.start) + '%', width: Math.max(8, pct(p.end) - pct(p.start)) + '%', top: 24 + i * 64, '--c': p.color, '--t': p.tint }}
                  title={`${p.name}: ${fmtShort(p.start)} to ${fmtShort(p.end)}`}>
                  <span>{p.name}</span>
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
