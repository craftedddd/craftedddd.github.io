import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { PROJECTS, TASKS, ACTIVITY, FORMS, APPS, PEOPLE, ME, TODAY } from './data/seed'
import { useToast, STATUS } from './components/ui'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import Dashboard from './components/Dashboard'
import ProjectView from './components/ProjectView'
import { AddTaskDrawer, TaskDetailDrawer } from './components/TaskDrawers'
import TemplateLibrary, { NewProjectModal } from './components/Templates'
import { FormList, Submissions, NewFormModal, FormEditor } from './components/Forms'
import { AppList, AppDetail } from './components/Apps'
import { DemoBadge, NotAvailable, InviteModal, CommandPalette } from './components/Extras'

const clone = (x) => structuredClone(x)
const TONE = { todo: 'orange', progress: 'blue', review: 'purple', done: 'green' }
const NEW_COLORS = [['#7C3AED', '#EDE9FE'], ['#0EA5E9', '#E0F2FE'], ['#DB2777', '#FCE7F3'], ['#CA8A04', '#FEF9C3']]
const addDays = (iso, n) => { const d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10) }

function seedTasks() {
  const count = {}
  return clone(TASKS).map((t) => ({ ...t, num: (count[t.project] = (count[t.project] || 0) + 1) }))
}

export default function App({ onReset }) {
  const toast = useToast()
  const [projects, setProjects] = useState(() => clone(PROJECTS))
  const [tasks, setTasks] = useState(seedTasks)
  const [activity, setActivity] = useState(() => clone(ACTIVITY))
  const [forms, setForms] = useState(() => clone(FORMS))
  const [apps, setApps] = useState(() => clone(APPS))
  const [liked, setLiked] = useState({})
  const [route, setRoute] = useState({ page: 'dashboard' })
  const [expanded, setExpanded] = useState({ harbor: true })
  const [side, setSide] = useState(false)
  const [drawer, setDrawer] = useState(null)
  const [modal, setModal] = useState(null)
  const [about, setAbout] = useState(false)
  const mainRef = useRef(null)

  const go = useCallback((r) => { setRoute(r); setSide(false); mainRef.current?.scrollTo(0, 0) }, [])
  const proj = (id) => projects.find((p) => p.id === id)
  const codeOf = (t) => `${proj(t.project)?.code || 'TSK'}-${String(t.num).padStart(2, '0')}`
  const log = (text, project) => setActivity((a) => [{ who: ME, text, when: 'Just now', project }, ...a])

  /* ---------- Tasks ---------- */
  const updateTask = (id, patch, silent) => {
    const t = tasks.find((x) => x.id === id)
    if (!t) return
    const moved = patch.status && patch.status !== t.status
    const entry = moved ? { who: ME, title: `Status changed to ${STATUS[patch.status].label}`, text: `${PEOPLE[ME].name} moved this task from ${STATUS[t.status].label} to ${STATUS[patch.status].label}.`, when: 'Just now' } : null
    setTasks((all) => all.map((x) => (x.id === id ? { ...x, ...patch, updated: 'Just now', log: entry ? [...x.log, entry] : x.log } : x)))
    if (moved) {
      log([[`Moved “${t.title}” from `], [STATUS[t.status].label, TONE[t.status]], [' → '], [STATUS[patch.status].label + '.', TONE[patch.status]]], t.project)
      if (!silent) toast(`“${t.title}” moved to ${STATUS[patch.status].label}`)
    }
  }
  const addTask = (f) => {
    const num = Math.max(0, ...tasks.filter((t) => t.project === f.project).map((t) => t.num)) + 1
    const t = {
      id: 't' + Date.now(), num, project: f.project, team: f.team, title: f.title, assignees: [f.assignee, ...(f.assignee === ME ? [] : [ME])],
      status: f.status, priority: f.priority, start: f.start, due: f.due, hours: f.hours, notes: f.notes, files: f.files, updated: 'Just now',
      log: [{ who: ME, title: `Created by ${PEOPLE[ME].name}`, text: `Task was created and assigned to ${PEOPLE[f.assignee].name}.`, when: 'Just now' }],
    }
    setTasks((all) => [...all, t])
    log([[`Created “${f.title}” for ${f.team}.`]], f.project)
    toast('Task created')
  }
  const deleteTask = (id, silent) => {
    const t = tasks.find((x) => x.id === id)
    setTasks((all) => all.filter((x) => x.id !== id))
    if (drawer?.id === id) setDrawer(null)
    if (!silent && t) toast(`“${t.title}” deleted`)
  }

  /* ---------- Projects ---------- */
  const createProject = (name, tpl) => {
    const id = 'p' + Date.now()
    const [color, tint] = NEW_COLORS[projects.length % NEW_COLORS.length]
    const code = name.split(/\s+/).map((w) => w[0]).join('').slice(0, 3).toUpperCase().padEnd(3, 'X')
    const zero = { 'UI & UX Designer': [0, 0, 0, 0], 'Frontend Developer': [0, 0, 0, 0], 'Backend Developer': [0, 0, 0, 0] }
    const p = { id, name, code, logo: null, color, tint, desc: tpl ? `Started from the ${tpl.name} template` : 'New project', members: 1, owner: ME, start: TODAY, end: addDays(TODAY, 56), base: zero, hours: { 'UI & UX Designer': 0, 'Frontend Developer': 0, 'Backend Developer': 0 }, createdAt: Date.now() }
    const teams = Object.keys(zero)
    const owners = ['sarah', 'aisha', 'mei']
    const newTasks = (tpl?.tasks || []).map((title, i) => ({
      id: id + 't' + i, num: i + 1, project: id, team: teams[i % 3], title, assignees: [owners[i % 3]], status: 'todo', priority: i < 2 ? 'high' : 'medium',
      start: addDays(TODAY, i * 3), due: addDays(TODAY, i * 3 + 7), hours: 4, notes: '', files: [], updated: 'Just now', log: [],
    }))
    setProjects((all) => [...all, p])
    setTasks((all) => [...all, ...newTasks])
    setExpanded((e) => ({ ...e, [id]: true }))
    log([[`Created the project “${name}”${tpl ? ` from the ${tpl.name} template` : ''}.`]], id)
    setModal(null)
    go({ page: 'project', project: id, tab: tpl ? 'list' : 'overview' })
    toast(`${name} created${tpl ? ` with ${newTasks.length} tasks` : ''}`)
  }

  /* ---------- Forms ---------- */
  const formById = (id) => forms.find((f) => f.id === id)
  const createForm = (name) => {
    const f = { id: 'f' + Date.now(), name: forms.some((x) => x.name === name) ? `${name} ${forms.length + 1}` : name, count: 0, status: 'draft', updated: 'Just now' }
    setForms((all) => [f, ...all])
    setModal(null)
    go({ page: 'editor', formId: f.id, project: route.project || 'harbor' })
  }
  const saveForm = (id, doc, publish) => {
    setForms((all) => all.map((f) => (f.id === id ? { ...f, doc, updated: 'Just now', ...(publish ? { status: 'published' } : {}) } : f)))
    if (publish) toast('Form published')
  }

  /* ---------- Apps ---------- */
  const toggleApp = (id) => {
    const a = apps.find((x) => x.id === id)
    setApps((all) => all.map((x) => (x.id === id ? { ...x, installed: !x.installed } : x)))
    toast(a.installed ? `${a.name} uninstalled` : `${a.name} installed`)
  }

  /* ---------- Shortcuts ---------- */
  useEffect(() => {
    const k = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setModal((m) => (m === 'palette' ? null : 'palette')) }
    }
    document.addEventListener('keydown', k)
    return () => document.removeEventListener('keydown', k)
  }, [])

  const openTask = (id) => setDrawer({ type: 'detail', id })
  const newTask = (preset = {}) => setDrawer({ type: 'add', preset: { project: route.project || 'harbor', ...(route.project ? { lockProject: true } : {}), ...preset } })
  const run = ([cmd, arg]) => {
    if (cmd === 'go') go(arg)
    if (cmd === 'task') openTask(arg)
    if (cmd === 'newTask') newTask()
    if (cmd === 'newProject') setModal({ type: 'project' })
    if (cmd === 'newForm') setModal('newForm')
  }

  /* ---------- Page ---------- */
  const p = route.project ? proj(route.project) : null
  const common = { onMenu: () => setSide(true), onSearch: () => setModal('palette'), onReset, onOpenApp: (id) => go({ page: 'app', appId: id }) }
  let head = null, body = null

  if (route.page === 'editor') {
    const f = formById(route.formId)
    return (
      <>
        <FormEditor key={f.id} form={f} onExit={() => go({ page: 'forms', project: route.project })} onSave={(doc) => saveForm(f.id, doc)} onPublish={(doc) => saveForm(f.id, doc, true)} />
        <DemoBadge onReset={onReset} open={about} setOpen={setAbout} />
      </>
    )
  }

  if (route.page === 'dashboard') {
    head = <Topbar {...common} title="Dashboard" sub="Your workspace to manage everything in one place." />
    body = <Dashboard projects={projects} tasks={tasks} activity={activity} codeOf={codeOf} go={go}
      onOpenProject={(id, tab = 'overview') => { go({ page: 'project', project: id, tab }); setExpanded((e) => ({ ...e, [id]: true })) }}
      onOpenTask={openTask} onNewProject={() => setModal({ type: 'project' })} onUpdateTask={updateTask} onDeleteTask={deleteTask} />
  } else if ((route.page === 'project' || route.page === 'team') && p) {
    const team = route.page === 'team' ? route.team : null
    head = <Topbar {...common} project={p} title={team || p.name} sub={team ? `Team in ${p.name}` : p.desc} />
    body = <ProjectView key={p.id + (team || '')} project={p} team={team} tab={route.tab || (team ? 'list' : 'overview')} setTab={(tab) => setRoute((r) => ({ ...r, tab }))}
      tasks={tasks} activity={activity} codeOf={codeOf} onOpenTask={openTask} onUpdateTask={updateTask} onDeleteTask={deleteTask} onAdd={newTask} onInvite={() => setModal('invite')} />
  } else if (route.page === 'forms' && p) {
    head = <Topbar {...common} project={p} title="Form Builder" sub={`Forms and lead capture for ${p.name}`} />
    body = <FormList forms={forms} onOpen={(id) => go({ page: 'form', project: p.id, formId: id })} onNew={() => setModal('newForm')}
      onEdit={(id) => go({ page: 'editor', project: p.id, formId: id })}
      onDuplicate={(id) => { const f = formById(id); setForms((all) => [{ ...f, id: 'f' + Date.now(), name: f.name + ' (copy)', count: 0, status: 'draft', updated: 'Just now' }, ...all]); toast('Form duplicated') }}
      onDelete={(id) => { setForms((all) => all.filter((f) => f.id !== id)); toast('Form deleted') }} />
  } else if (route.page === 'form' && formById(route.formId)) {
    const f = formById(route.formId)
    head = <Topbar {...common} back={() => go({ page: 'forms', project: route.project })} crumb="Form Builder" title={f.name} sub={`${f.status === 'published' ? 'Published' : 'Draft'} form with ${f.count.toLocaleString('en-US')} submissions`} />
    body = <Submissions form={f} onEdit={() => go({ page: 'editor', project: route.project, formId: f.id })} />
  } else if (route.page === 'templates') {
    head = <Topbar {...common} title="Template Library" sub="Start a project from a ready-made setup." />
    body = <TemplateLibrary liked={liked} onLike={(id) => setLiked((l) => ({ ...l, [id]: !l[id] }))} onOpen={(t) => setModal({ type: 'project', start: t })} onScratch={() => setModal({ type: 'project', scratch: true })} />
  } else if (route.page === 'apps') {
    head = <Topbar {...common} title="Apps" sub="Connect the tools your team already uses." />
    body = <AppList apps={apps} onOpen={(id) => go({ page: 'app', appId: id })} onToggle={toggleApp} />
  } else if (route.page === 'app') {
    const a = apps.find((x) => x.id === route.appId)
    head = <Topbar {...common} back={() => go({ page: 'apps' })} crumb="Apps" title={a.name} sub="What it does, what people say, and what it can access." />
    body = <AppDetail app={a} onToggle={toggleApp} />
  } else if (route.page === 'na' && p) {
    head = <Topbar {...common} project={p} title={route.na === 'milestone' ? 'Milestone' : 'Discussion'} sub={p.name} />
    body = <NotAvailable page={route.na} onBack={() => go({ page: 'project', project: p.id, tab: 'overview' })} />
  } else {
    head = <Topbar {...common} title="Dashboard" />
    body = <NotAvailable page="milestone" onBack={() => go({ page: 'dashboard' })} />
  }

  const dTask = drawer?.type === 'detail' ? tasks.find((t) => t.id === drawer.id) : null

  return (
    <div className="app">
      <Sidebar route={route} go={go} projects={projects} expanded={expanded} setExpanded={setExpanded} open={side} onClose={() => setSide(false)} onReset={onReset} onAbout={() => setAbout(true)} />
      <main className="main" ref={mainRef}>
        {head}
        {body}
      </main>

      {drawer?.type === 'add' && <AddTaskDrawer preset={drawer.preset} projects={projects} onClose={() => setDrawer(null)} onCreate={addTask} />}
      {dTask && <TaskDetailDrawer key={dTask.id} task={dTask} project={proj(dTask.project)} projects={projects} codeOf={codeOf} onClose={() => setDrawer(null)} onUpdate={updateTask} onDelete={deleteTask} />}

      {modal?.type === 'project' && <NewProjectModal startWith={modal.start} scratchFirst={modal.scratch} liked={liked} onLike={(id) => setLiked((l) => ({ ...l, [id]: !l[id] }))}
        onClose={() => setModal(null)} onUse={(t, name) => createProject(name, t)} onScratch={(name) => createProject(name)} />}
      {modal === 'newForm' && <NewFormModal liked={liked} onLike={(id) => setLiked((l) => ({ ...l, [id]: !l[id] }))} onClose={() => setModal(null)} onCreate={createForm} />}
      {modal === 'invite' && p && <InviteModal project={p} onClose={() => setModal(null)} />}
      {modal === 'palette' && <CommandPalette projects={projects} tasks={tasks} onClose={() => setModal(null)} run={run} />}

      <DemoBadge onReset={onReset} open={about} setOpen={setAbout} />
    </div>
  )
}
