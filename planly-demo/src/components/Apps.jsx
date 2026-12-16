import { useState } from 'react'
import { Search, Star, Laptop, Heart, List, MessageSquare, ShieldCheck, ExternalLink, Lock, Eye, Trash2, KeyRound } from 'lucide-react'
import { appDetail, REVIEWS, PEOPLE } from '../data/seed'
import { Avatar, Empty } from './ui'

function Meta({ app }) {
  return (
    <p className="t-xs muted row gap-12">
      <span className="row gap-4"><Star size={14} className="tx-blue" />{app.rating}</span>
      <span className="row gap-4"><Laptop size={14} />{app.uses} uses</span>
      <span className="row gap-4"><Heart size={14} />{app.likes} likes</span>
    </p>
  )
}

function InstallBtn({ app, onToggle }) {
  return app.installed
    ? <button className="btn btn-outline" onClick={(e) => { e.stopPropagation(); onToggle(app.id) }}>Uninstall</button>
    : <button className="btn btn-primary" onClick={(e) => { e.stopPropagation(); onToggle(app.id) }}>Install</button>
}

export function AppList({ apps, onOpen, onToggle }) {
  const [q, setQ] = useState('')
  const [only, setOnly] = useState('all')
  const rows = apps.filter((a) => a.name.toLowerCase().includes(q.toLowerCase()) && (only === 'all' || (only === 'installed') === a.installed))
  return (
    <>
      <div className="lib-search row gap-8">
        <label className="search"><Search size={16} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" aria-label="Search apps" /></label>
        <div className="seg">{[['all', 'All'], ['installed', 'Installed'], ['available', 'Available']].map(([k, l]) => <button key={k} className={only === k ? 'on' : ''} onClick={() => setOnly(k)}>{l}</button>)}</div>
      </div>
      <div className="content app-list">
        {rows.map((a) => (
          <div key={a.id} className="card app-item" role="button" tabIndex={0} onClick={() => onOpen(a.id)} onKeyDown={(e) => e.key === 'Enter' && onOpen(a.id)}>
            <img src={a.icon} alt="" width={44} height={44} className="app-ico" />
            <div className="grow"><p className="semibold">{a.name}</p><p className="muted t-sm">{a.desc}</p><div className="mt-8"><Meta app={a} /></div></div>
            <InstallBtn app={a} onToggle={onToggle} />
          </div>
        ))}
        {!rows.length && <Empty title="No apps found" text="Try a different search." />}
      </div>
    </>
  )
}

export function AppDetail({ app, onToggle }) {
  const [tab, setTab] = useState('overview')
  const d = appDetail(app)
  return (
    <>
      <div className="app-hero">
        <img src={app.icon} alt="" width={84} height={84} className="app-ico lg" />
        <div className="grow"><p className="t-lg semibold">{app.name}</p><p className="muted t-sm">{app.desc}</p><div className="mt-8"><Meta app={app} /></div></div>
        <div className="row gap-8 wrap">
          {app.demo && <a className="btn btn-outline" href={app.demo} target="_blank" rel="noopener"><ExternalLink size={16} />Open live demo</a>}
          <InstallBtn app={app} onToggle={onToggle} />
        </div>
      </div>
      <div className="tabs tabs-pad" role="tablist">
        {[['overview', 'Overview', List], ['review', 'Review', MessageSquare], ['privacy', 'Privacy & Security', ShieldCheck]].map(([k, l, I]) => (
          <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}><I size={16} />{l}</button>
        ))}
      </div>
      <div className="content prose">
        {tab === 'overview' && (
          <>
            <h3>What this app does</h3><p className="muted">{d.does}</p>
            <h3>What problem it solves</h3><p className="muted">{d.solves}</p>
            <h3>What you can do with {app.name} + Planly</h3><ul className="bullets muted">{d.can.map((x) => <li key={x}>{x}</li>)}</ul>
            <h3>Highlights</h3><ul className="bullets muted">{d.highlights.map((x) => <li key={x}>{x}</li>)}</ul>
          </>
        )}
        {tab === 'review' && (
          <div className="reviews">
            <div className="card rating-sum"><b className="t-2xl">{app.rating}</b><span className="stars">{[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} fill={i <= Math.round(app.rating) ? 'currentColor' : 'none'} />)}</span><span className="muted t-sm">Based on {app.likes} likes</span></div>
            {REVIEWS.map((r) => (
              <div key={r.who} className="card review">
                <div className="row gap-8"><Avatar id={r.who} size={32} /><div><p className="semibold">{PEOPLE[r.who].name}</p><p className="t-xs muted">{r.when}</p></div>
                  <span className="stars ml-auto">{[1, 2, 3, 4, 5].map((i) => <Star key={i} size={14} fill={i <= r.stars ? 'currentColor' : 'none'} />)}</span></div>
                <p className="muted mt-8">{r.text}</p>
              </div>
            ))}
          </div>
        )}
        {tab === 'privacy' && (
          <>
            <h3>Data this app can access</h3>
            <ul className="perm">
              <li><Eye size={16} />Read project names, task titles and statuses</li>
              <li><MessageSquare size={16} />Post updates on behalf of the workspace</li>
              <li><KeyRound size={16} />Uses a workspace token, never your password</li>
            </ul>
            <h3>How your data is handled</h3>
            <ul className="perm">
              <li><Lock size={16} />Data is encrypted in transit and at rest</li>
              <li><Trash2 size={16} />Uninstalling removes the app's access right away</li>
            </ul>
          </>
        )}
      </div>
    </>
  )
}
