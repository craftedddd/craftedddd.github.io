import { ChevronDown, ChevronUp, House, LayoutTemplate, Settings, RotateCcw, Info, Building2, Plus } from 'lucide-react'
import { IconApps } from '@tabler/icons-react'
import { WORKSPACE, PEOPLE, ME, TEAMS } from '../data/seed'
import { Avatar, ProjectLogo, Menu, useToast } from './ui'

export default function Sidebar({ route, go, projects, expanded, setExpanded, open, onClose, onReset, onAbout }) {
  const toast = useToast()
  const nav = (r) => { go(r); onClose() }
  const toggle = (id, key = id) => setExpanded((e) => ({ ...e, [key]: !e[key] }))
  const me = PEOPLE[ME]

  return (
    <>
      {open && <div className="side-scrim" onClick={onClose} />}
      <nav className={`sidebar ${open ? 'open' : ''}`} aria-label="Main">
        <Menu label="Workspace menu" align="left" className="ws-menu" trigger={(p) => (
          <button className="ws" onClick={p.toggle} aria-expanded={p.open} aria-label={p['aria-label']}>
            <img src={WORKSPACE.logo} alt="" width={32} height={32} className="ws-logo" />
            <span className="ws-text"><b>{WORKSPACE.name}</b><span>{WORKSPACE.domain}</span></span>
            <ChevronDown size={16} className="muted" />
          </button>
        )} items={[
          { label: WORKSPACE.name, icon: Building2, active: true },
          { label: 'Create workspace', icon: Plus, onClick: () => toast('This demo has one workspace') },
        ]} />

        <div className="side-scroll">
          <button className={`side-item ${route.page === 'dashboard' ? 'active' : ''}`} onClick={() => nav({ page: 'dashboard' })}>
            <House size={16} /><span>Dashboard</span>
          </button>

          {projects.map((p) => {
            const isOpen = expanded[p.id]
            const here = route.project === p.id && ['project', 'team', 'forms', 'form', 'na'].includes(route.page)
            return (
              <div key={p.id} className="side-group">
                <div className={`side-item has-toggle ${here ? 'active' : ''}`}>
                  <button className="side-main" onClick={() => { nav({ page: 'project', project: p.id, tab: 'overview' }); setExpanded((e) => ({ ...e, [p.id]: true })) }}>
                    <ProjectLogo project={p} size={16} /><span>{p.name}</span>
                  </button>
                  <button className="side-toggle" onClick={() => toggle(p.id)} aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${p.name}`} aria-expanded={!!isOpen}>
                    {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                </div>
                {isOpen && (
                  <div className="side-sub">
                    <button className="side-subitem" onClick={() => toggle(p.id, p.id + ':teams')} aria-expanded={expanded[p.id + ':teams'] !== false}>
                      <span>Group/Team</span>
                    </button>
                    {expanded[p.id + ':teams'] !== false && (
                      <div className="side-sub2">
                        {TEAMS.map((t) => (
                          <button key={t} className={`side-subitem ${route.page === 'team' && route.project === p.id && route.team === t ? 'current' : ''}`}
                            onClick={() => nav({ page: 'team', project: p.id, team: t, tab: 'list' })}>{t}</button>
                        ))}
                      </div>
                    )}
                    <button className={`side-subitem ${['forms', 'form'].includes(route.page) && route.project === p.id ? 'current' : ''}`} onClick={() => nav({ page: 'forms', project: p.id })}>Form Builder</button>
                    <button className={`side-subitem ${route.page === 'na' && route.na === 'milestone' && route.project === p.id ? 'current' : ''}`} onClick={() => nav({ page: 'na', na: 'milestone', project: p.id })}>Milestone</button>
                    <button className={`side-subitem ${route.page === 'na' && route.na === 'discussion' && route.project === p.id ? 'current' : ''}`} onClick={() => nav({ page: 'na', na: 'discussion', project: p.id })}>Discussion</button>
                  </div>
                )}
              </div>
            )
          })}

          <button className={`side-item ${route.page === 'templates' ? 'active' : ''}`} onClick={() => nav({ page: 'templates' })}>
            <LayoutTemplate size={16} /><span>Template Library</span>
          </button>
          <button className={`side-item ${['apps', 'app'].includes(route.page) ? 'active' : ''}`} onClick={() => nav({ page: 'apps' })}>
            <IconApps size={16} stroke={1.75} /><span>Apps</span>
          </button>
        </div>

        <div className="side-foot">
          <Avatar id={ME} size={32} />
          <span className="ws-text"><b>{me.name}</b><span>{me.email}</span></span>
          <Menu label="Account menu" align="up" trigger={(p) => (
            <button className="icon-btn ghost sm" onClick={p.toggle} aria-label={p['aria-label']} aria-expanded={p.open}><Settings size={16} /></button>
          )} items={[
            { label: 'About this demo', icon: Info, onClick: onAbout },
            { label: 'Reset demo data', icon: RotateCcw, onClick: onReset },
          ]} />
        </div>
      </nav>
    </>
  )
}
