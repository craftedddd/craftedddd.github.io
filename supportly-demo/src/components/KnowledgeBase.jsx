import { useRef, useState } from 'react'
import { Search, ChevronDown, ChevronUp, Package, BookOpen, Ellipsis, ArrowLeft, Copy, ExternalLink, FilePlus2, FolderPlus } from 'lucide-react'
import { Avatar, useOutside, useMedia } from './ui'
import { ARTICLES, KB_CATEGORIES, articleUrl } from '../data/seed'

/** Knowledge Base: categories on the left, article on the right. */
export default function KnowledgeBase({ initial, toast }) {
  const phone = useMedia('(max-width: 767px)')
  const [active, setActive] = useState(initial || 'cancel-booking')
  const [view, setView] = useState(initial ? 'article' : 'list')
  const [open, setOpen] = useState({ Bookings: true, Payments: true, Support: true })
  const [q, setQ] = useState('')
  const [edit, setEdit] = useState(false)
  const [menu, setMenu] = useState(null)
  const [edits, setEdits] = useState({})
  const ref = useOutside(!!menu, () => setMenu(null))
  const body = useRef(null)
  const a = ARTICLES.find((x) => x.id === active)
  const content = edits[active] || a.body

  const pick = (id) => { setActive(id); setView('article'); setEdit(false) }
  const save = () => {
    const ps = [...body.current.querySelectorAll('p')].map((p) => p.innerText.trim()).filter(Boolean)
    setEdits({ ...edits, [active]: ps }); setEdit(false); toast('Article saved')
  }

  return (
    <div className="page" ref={ref}>
      <div className="page-head">
        <div><h1>Knowledge Base</h1><p className="muted d-only">View and manage all your articles.</p></div>
        <div style={{ position: 'relative' }}>
          <button className="btn btn-teal" onClick={() => setMenu(menu === 'add' ? null : 'add')} aria-haspopup="menu">Add Article<ChevronDown size={16} /></button>
          {menu === 'add' && (
            <div className="pop menu-pop" style={{ top: 40, right: 0, width: 180 }}>
              <button className="menu-item" onClick={() => { setMenu(null); toast('Article editor is not part of this demo') }}><FilePlus2 size={16} />New article</button>
              <button className="menu-item" onClick={() => { setMenu(null); toast('Category editor is not part of this demo') }}><FolderPlus size={16} />New category</button>
            </div>
          )}
        </div>
      </div>
      <div className={`kb view-${view}`}>
        <nav className="kb-nav" aria-label="Articles">
          <div className="input" style={{ marginBottom: 12 }}><Search size={16} className="muted" /><input placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search articles" /></div>
          {KB_CATEGORIES.map((cat) => {
            const items = ARTICLES.filter((x) => x.cat === cat && x.title.toLowerCase().includes(q.toLowerCase()))
            if (q && !items.length) return null
            const isOpen = q ? true : open[cat]
            return (
              <div key={cat}>
                <button className="kb-cat" onClick={() => setOpen({ ...open, [cat]: !open[cat] })} aria-expanded={!!isOpen}>
                  <Package size={16} /><span className="grow">{cat}</span>{isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {isOpen && (
                  <div className="kb-items">
                    {items.map((x) => (
                      <button key={x.id} className={`kb-item ${active === x.id && (!phone || view === 'article') ? 'active' : ''}`} onClick={() => pick(x.id)}>
                        <BookOpen size={16} /><span className="ellipsis">{x.title}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </nav>
        <article className="kb-article">
          <div className="kb-art-head">
            <div className="grow">
              {phone && <button className="row muted t-xs" style={{ gap: 4, marginBottom: 8 }} onClick={() => setView('list')}><ArrowLeft size={14} />All articles</button>}
              <h2>{a.title}</h2>
              <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
                <span className="badge b-green">Published</span>
                <span className="muted t-xs row" style={{ gap: 6 }}>Last edited {edits[active] ? 'just now' : a.edited} by <Avatar id="nadia" size={24} /></span>
              </div>
            </div>
            <div className="row" style={{ gap: 12, position: 'relative' }}>
              {edit
                ? <><button className="btn btn-outline" onClick={() => setEdit(false)}>Cancel</button><button className="btn btn-teal" onClick={save}>Save</button></>
                : <button className="btn btn-outline" onClick={() => setEdit(true)}>Edit Article</button>}
              <button className="tool-btn" aria-label="More" onClick={() => setMenu(menu === 'more' ? null : 'more')}><Ellipsis size={16} /></button>
              {menu === 'more' && (
                <div className="pop menu-pop" style={{ top: 40, right: 0, width: 190 }}>
                  <button className="menu-item" onClick={() => { setMenu(null); navigator.clipboard?.writeText('https://' + articleUrl(a)); toast('Article link copied') }}><Copy size={16} />Copy link</button>
                  <button className="menu-item" onClick={() => { setMenu(null); toast(articleUrl(a)) }}><ExternalLink size={16} />View public page</button>
                </div>
              )}
            </div>
          </div>
          <div className="kb-art-body" ref={body}>
            <h1>{a.title}</h1>
            {content.map((p, i) => <p key={active + i + (edits[active] ? 'e' : '')} contentEditable={edit} suppressContentEditableWarning>{p}</p>)}
          </div>
        </article>
      </div>
    </div>
  )
}
