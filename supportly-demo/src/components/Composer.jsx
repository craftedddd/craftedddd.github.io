import { useEffect, useRef, useState } from 'react'
import { Plus, Type, Smile, Sparkles, Paperclip, Book, ChevronDown, Search, Mic, Phone, X, Square, Pause, Play, ArrowRight, FileText, Bold, Italic, Strikethrough, Link, List, ListOrdered, Undo2, Redo2, Pencil, Check } from 'lucide-react'
import { IconMessageBolt, IconArrowBackUp, IconLanguage, IconArrowsMaximize, IconListDetails } from '@tabler/icons-react'
import { ChannelIcon, channelLabel, useOutside } from './ui'
import { AGENT, ARTICLES, PANEL_ARTICLES, TEMPLATES, EMOJIS, articleUrl } from '../data/seed'

const SUGGEST = {
  'SPT-153': 'Hi Olivia, your refund of $640 has been submitted to the airline. You will receive a confirmation email as soon as it is processed. In the meantime, would you like us to look for an alternative flight to Bali for the same week?',
  'SPT-154': 'Hi Courtney, thanks for the screenshot. I can see two charges of $312 for the same Tokyo booking. I have asked our finance team to reverse the duplicate, and you will see it back on your card within 5 business days.',
  'SPT-155': 'Hi Arlene, good news! Your Komodo island tour e-ticket is ready. I have just sent it to your email, and you can also download it from the My Trips page.',
  'SPT-156': 'Hi Wade, yes, your Seoul hotel booking is still within the free cancellation window. I have cancelled it for you and the full amount will be refunded within 3 to 5 business days.',
  'SPT-157': 'Hi Jenny, I have removed one passenger from your Lombok group booking. The refund for that ticket is $185 and it will go back to your original payment method.',
  'SPT-158': 'Hi Ronald, thanks for sending the visa documents. Our team has reviewed them and everything looks complete, so your group tour is now confirmed.',
}
const TRANSLATE_ID = {
  'SPT-153': 'Hai Olivia, pengembalian dana sebesar $640 sudah kami ajukan ke maskapai. Kamu akan menerima email konfirmasi begitu prosesnya selesai. Sementara itu, apakah kamu mau kami carikan penerbangan alternatif ke Bali di minggu yang sama?',
}

/** Reply box under the conversation. Everything works locally with fake data. */
export default function Composer({ ticket, contact, onSend, onCall, toast }) {
  const firstName = (contact?.name || 'there').split(' ')[0]
  const [channel, setChannel] = useState(ticket.channel)
  const [text, setText] = useState(ticket.draft || '')
  const [hist, setHist] = useState({ past: [], future: [] })
  const [pop, setPop] = useState(null) // 'emoji' | 'templates' | 'kb' | 'via' | 'send' | 'tone' | 'lang'
  const [bar, setBar] = useState(null) // 'format' | 'ai'
  const [cc, setCc] = useState(false)
  const [files, setFiles] = useState([])
  const [rec, setRec] = useState(null) // { t, paused }
  const [hoverTpl, setHoverTpl] = useState(null)
  const [q, setQ] = useState('')
  const [fmt, setFmt] = useState({})
  const ta = useRef(null)
  const popRef = useOutside(!!pop, () => { setPop(null); setQ('') })

  useEffect(() => {
    if (!rec || rec.paused) return
    const i = setInterval(() => setRec((r) => r && { ...r, t: r.t + 1 }), 1000)
    return () => clearInterval(i)
  }, [rec])

  const change = (v, record = true) => {
    if (record) setHist((h) => ({ past: [...h.past.slice(-30), text], future: [] }))
    setText(v)
  }
  const insertAtCursor = (s) => {
    const el = ta.current
    if (!el) return change(text + s)
    const a = el.selectionStart ?? text.length, b = el.selectionEnd ?? text.length
    change(text.slice(0, a) + s + text.slice(b))
    requestAnimationFrame(() => { el.focus(); el.selectionStart = el.selectionEnd = a + s.length })
  }
  const fill = (body) => body
    .replaceAll('{{booking_code}}', ticket.id === 'SPT-153' ? '#VY-48291' : '#VY-' + ticket.id.slice(4) + '07')
    .replaceAll('{{refund_amount}}', ticket.id === 'SPT-153' ? '$640' : '$312')
    .replaceAll('{{agent_name}}', AGENT.name)
    .replaceAll('{{customer_name}}', firstName)

  const send = (resolve = false) => {
    if (!text.trim() && files.length === 0) { toast('Write a reply first'); ta.current?.focus(); return }
    onSend({ text: text.trim(), files, channel, resolve })
    setHist({ past: [], future: [] }); setText(''); setFiles([]); setPop(null); setBar(null)
  }
  const ai = (kind, arg) => {
    if (kind === 'suggest') return change(SUGGEST[ticket.id] || `Hi ${firstName}, thanks for reaching out. I’m looking into this now and will update you shortly.`)
    if (!text.trim()) return toast('Write or suggest a reply first')
    if (kind === 'grammar') { change(text.replace(/\s+/g, ' ').replace(/ ([,.!?])/g, '$1').replace(/^./, (c) => c.toUpperCase())); return toast('Grammar checked') }
    if (kind === 'expand') return change(text.replace(/\s*$/, '') + `\n\nIf you have any other questions about your trip, just reply to this message. We’re here 24/7.\n\nBest regards,\n${AGENT.name}`)
    if (kind === 'summarize') { const s = text.split(/(?<=[.!?])\s/)[0]; return change(s) }
    if (kind === 'tone') {
      const t = text.replace(/^(Hi|Hello|Dear) [^,]+,\s*/, '')
      return change(arg === 'Formal' ? `Dear ${contact?.name || 'Customer'},\n\n${t}` : `Hi ${firstName}! ${t}`)
    }
    if (kind === 'translate') {
      if (TRANSLATE_ID[ticket.id] && text.startsWith('Hi Olivia, your refund')) return change(TRANSLATE_ID[ticket.id])
      return toast(`In this demo, translation works on the suggested reply for Olivia`)
    }
  }
  const onKey = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') { e.preventDefault(); send() }
  }
  const undo = () => setHist((h) => { if (!h.past.length) return h; const prev = h.past[h.past.length - 1]; setText(prev); return { past: h.past.slice(0, -1), future: [text, ...h.future] } })
  const redo = () => setHist((h) => { if (!h.future.length) return h; const nx = h.future[0]; setText(nx); return { past: [...h.past, text], future: h.future.slice(1) } })

  const articles = q ? ARTICLES.filter((a) => a.title.toLowerCase().includes(q.toLowerCase())) : ARTICLES.filter((a) => PANEL_ARTICLES.includes(a.id))
  const templates = TEMPLATES.filter((t) => t.title.toLowerCase().includes(q.toLowerCase()))
  const isChat = channel !== 'gmail'

  if (rec) {
    const bars = Array.from({ length: 110 }, (_, i) => 8 + Math.abs(Math.sin(i * 1.7) * 30 + Math.cos(i * .6) * 10))
    const played = Math.min(110, rec.t * 4)
    const mm = String(Math.floor(rec.t / 60)).padStart(2, '0'), ss = String(rec.t % 60).padStart(2, '0')
    return (
      <div className="composer-wrap">
        <div className="composer">
          <div className="cmp-head"><div className="left"><div className="cmp-field"><span className="t-xs muted">Via</span><span className="chip"><ChannelIcon channel={channel} />{channelLabel(channel)}</span></div><div className="cmp-field d-only"><span className="t-xs muted">From</span><span className="chip">{AGENT.name}</span></div></div></div>
          <div className="recording">
            <div className="wave" aria-hidden>{bars.map((h, i) => <i key={i} className={i < played ? '' : 'off'} style={{ height: i < played ? h : 6 }} />)}</div>
            <div className="rec-foot">
              <span className="rec-dot" /><span className="semibold">{mm}:{ss}</span>
              <span className="grow" />
              <button className="btn" style={{ background: 'var(--red)', color: '#fff' }} onClick={() => { setRec(null); toast('Recording discarded') }}><Square size={14} />Stop</button>
              <button className="btn btn-outline" onClick={() => setRec((r) => ({ ...r, paused: !r.paused }))}>{rec.paused ? <Play size={14} /> : <Pause size={14} />}{rec.paused ? 'Resume' : 'Pause'}</button>
              <button className="btn btn-dark btn-sq" aria-label="Send voice note" onClick={() => { onSend({ voice: Math.max(rec.t, 1), channel }); setRec(null) }}><ArrowRight size={16} /></button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="composer-wrap" ref={popRef}>
      <div className="composer">
        <div className="cmp-head">
          <div className="left">
            <div className="cmp-field" style={{ position: 'relative' }}>
              <span className="t-xs muted">Via</span>
              <button className="chip" onClick={() => setPop(pop === 'via' ? null : 'via')} aria-haspopup="menu"><ChannelIcon channel={channel} />{channelLabel(channel)}{isChat && <ChevronDown size={14} />}</button>
              {pop === 'via' && (
                <div className="pop menu-pop" style={{ top: 30, left: 24 }}>
                  {['gmail', 'whatsapp', 'instagram'].map((c) => (
                    <button key={c} className="menu-item" onClick={() => { setChannel(c); setPop(null) }}><ChannelIcon channel={c} />{channelLabel(c)}{channel === c && <kbd>✓</kbd>}</button>
                  ))}
                </div>
              )}
            </div>
            <div className="cmp-field d-only"><span className="t-xs muted">From</span><span className="chip">{AGENT.name}</span></div>
          </div>
          {isChat ? (
            <div className="row" style={{ gap: 8 }}>
              <button className="tool-btn tip" data-tip="Record voice note" aria-label="Record voice note" onClick={() => setRec({ t: 0 })}><Mic size={16} /></button>
              <button className="tool-btn tip" data-tip="Call customer" aria-label="Call customer" onClick={onCall}><Phone size={16} /></button>
            </div>
          ) : (
            <button className="btn btn-outline" style={{ height: 26, padding: '4px 8px' }} onClick={() => setCc((s) => !s)}><Plus size={16} />Cc / Bcc</button>
          )}
        </div>
        {cc && !isChat && (
          <div className="cmp-extra">
            <label>Cc:<input placeholder="" /></label>
            <label>Bcc:<input /></label>
            <label>Subject:<input defaultValue={`Re: ${ticket.tag} #${ticket.id}`} /></label>
          </div>
        )}
        <textarea ref={ta} className="cmp-text" value={text} onChange={(e) => change(e.target.value)} onKeyDown={onKey}
          placeholder={`Reply to ${firstName}…`} aria-label="Reply"
          style={{ fontWeight: fmt.b ? 600 : 400, fontStyle: fmt.i ? 'italic' : 'normal', textDecoration: fmt.s ? 'line-through' : 'none' }} />
        {files.length > 0 && (
          <div className="cmp-attach">
            {files.map((f, i) => (
              <span key={i} className="chip">{f.article ? <Book size={14} color="var(--blue-600)" /> : <FileText size={14} />}{f.name}<button aria-label="Remove" onClick={() => setFiles(files.filter((_, j) => j !== i))}><X size={12} /></button></span>
            ))}
          </div>
        )}
        {bar === 'format' && (
          <div className="fmt-bar">
            <button className="sel wide" onClick={() => toast('Font: DM Sans')}>DM Sans<ChevronDown size={14} /></button>
            <button className="sel">14<ChevronDown size={14} /></button>
            {[['b', Bold], ['i', Italic], ['s', Strikethrough]].map(([k, I]) => (
              <button key={k} className={`icon-btn ${fmt[k] ? 'on' : ''}`} style={fmt[k] ? { background: 'var(--bg-muted)' } : null} onClick={() => setFmt({ ...fmt, [k]: !fmt[k] })} aria-pressed={!!fmt[k]}><I size={16} /></button>
            ))}
            <button className="icon-btn" onClick={() => insertAtCursor('https://help.voyara.travel')}><Link size={16} /></button>
            <button className="icon-btn" onClick={() => insertAtCursor('\n• ')}><List size={16} /></button>
            <button className="icon-btn" onClick={() => insertAtCursor('\n1. ')}><ListOrdered size={16} /></button>
          </div>
        )}
        {bar === 'ai' && (
          <div className="cmp-bar" style={{ position: 'relative' }}>
            <button className="opt" onClick={() => ai('suggest')}><IconArrowBackUp size={16} />Suggest Reply</button>
            <button className="opt" onClick={() => setPop(pop === 'tone' ? null : 'tone')}><Pencil size={14} />Change Tone<ChevronDown size={14} /></button>
            <button className="opt" onClick={() => ai('grammar')}><Check size={14} />Fix Grammar</button>
            <button className="opt" onClick={() => setPop(pop === 'lang' ? null : 'lang')}><IconLanguage size={16} />Translate<ChevronDown size={14} /></button>
            <button className="opt" onClick={() => ai('expand')}><IconArrowsMaximize size={16} />Expand</button>
            <button className="opt" onClick={() => ai('summarize')}><IconListDetails size={16} />Summarize</button>
            {pop === 'tone' && <div className="pop menu-pop" style={{ bottom: 38, left: 110 }}>{['Friendly', 'Formal'].map((t) => <button key={t} className="menu-item" onClick={() => { ai('tone', t); setPop(null) }}>{t}</button>)}</div>}
            {pop === 'lang' && <div className="pop menu-pop" style={{ bottom: 38, left: 330 }}>{['Bahasa Indonesia'].map((t) => <button key={t} className="menu-item" onClick={() => { ai('translate', t); setPop(null) }}>{t}</button>)}</div>}
          </div>
        )}
        <div className="cmp-foot">
          <div className="cmp-tools" style={{ position: 'relative' }}>
            <button className={`icon-btn tip ${bar === 'format' ? 'on' : ''}`} data-tip="Formatting" aria-label="Formatting" onClick={() => setBar(bar === 'format' ? null : 'format')}><Type size={20} strokeWidth={1.75} /></button>
            <button className={`icon-btn tip ${pop === 'emoji' ? 'on' : ''}`} data-tip="Emoji" aria-label="Emoji" onClick={() => setPop(pop === 'emoji' ? null : 'emoji')}><Smile size={20} strokeWidth={1.75} /></button>
            <button className={`icon-btn tip ${bar === 'ai' ? 'on' : ''}`} data-tip="Compose with AI" aria-label="Compose with AI" onClick={() => setBar(bar === 'ai' ? null : 'ai')}><Sparkles size={20} strokeWidth={1.75} /></button>
            <button className="icon-btn tip" data-tip="Attach file" aria-label="Attach file" onClick={() => { setFiles([...files, { name: files.length ? `booking_receipt_${files.length}.pdf` : 'boarding_pass.pdf' }]); toast('File attached (demo file)') }}><Paperclip size={20} strokeWidth={1.75} /></button>
            <button className={`icon-btn tip ${pop === 'templates' ? 'on' : ''}`} data-tip="Message templates" aria-label="Message templates" onClick={() => setPop(pop === 'templates' ? null : 'templates')}><IconMessageBolt size={20} stroke={1.75} /></button>
            <button className={`icon-btn tip ${pop === 'kb' ? 'on' : ''}`} data-tip="Knowledge base" aria-label="Insert article" onClick={() => setPop(pop === 'kb' ? null : 'kb')}><Book size={20} strokeWidth={1.75} /></button>
            <button className="icon-btn tip d-only" data-tip="Undo" aria-label="Undo" onClick={undo} disabled={!hist.past.length} style={{ opacity: hist.past.length ? 1 : .4 }}><Undo2 size={20} strokeWidth={1.75} /></button>
            <button className="icon-btn tip d-only" data-tip="Redo" aria-label="Redo" onClick={redo} disabled={!hist.future.length} style={{ opacity: hist.future.length ? 1 : .4 }}><Redo2 size={20} strokeWidth={1.75} /></button>

            {pop === 'emoji' && (
              <div className="pop cmp-pop" style={{ bottom: 40, left: 16, width: 258 }}>
                <div className="pop-title">Emoji</div>
                <div className="pop-search"><Search size={16} className="muted" /><input placeholder="Search Emoji" value={q} onChange={(e) => setQ(e.target.value)} /></div>
                <div style={{ maxHeight: 230, overflowY: 'auto', padding: '0 12px 12px' }}>
                  {Object.entries(EMOJIS).map(([cat, list]) => (
                    <div key={cat}>
                      <p className="t-xs muted" style={{ margin: '8px 0 6px' }}>{cat}</p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                        {list.map((e, i) => <button key={cat + i} className="icon-btn" style={{ fontSize: 18 }} onClick={() => { insertAtCursor(e); setPop(null) }}>{e}</button>)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {pop === 'templates' && (
              <div className="pop cmp-pop" style={{ bottom: 40, left: 100, width: 210 }} onMouseLeave={() => setHoverTpl(null)}>
                <div className="pop-title">Message Templates</div>
                <div className="pop-search"><Search size={16} className="muted" /><input placeholder="Search items" value={q} onChange={(e) => setQ(e.target.value)} /></div>
                <div style={{ padding: '0 4px 4px' }}>
                  {templates.map((t) => (
                    <button key={t.id} className={`pop-item ${hoverTpl?.id === t.id ? 'active' : ''}`} onMouseEnter={() => setHoverTpl(t)} onFocus={() => setHoverTpl(t)} onClick={() => { change(fill(t.body)); setPop(null); toast(`Template “${t.title}” inserted`) }}>
                      <IconMessageBolt size={16} stroke={1.75} style={{ marginTop: 2, flex: '0 0 auto' }} />
                      <span className="grow"><p className="ellipsis">{t.title}</p><p className="t-xs muted ellipsis">{fill(t.body).replace(/\n/g, ' ')}</p>
                        <p className="t-xs muted m-only" style={{ whiteSpace: 'pre-wrap', marginTop: 4 }}>{t.body.slice(0, 90)}…</p></span>
                    </button>
                  ))}
                  <button className="pop-item" onClick={() => toast('Template editor is not part of this demo')}><Plus size={16} />Add Message Templates</button>
                </div>
                {hoverTpl && (
                  <div className="pop d-only" style={{ left: 'calc(100% + 12px)', bottom: 0, width: 210, padding: 12, animation: 'none' }}>
                    <p className="semibold row" style={{ justifyContent: 'space-between', marginBottom: 8 }}>{hoverTpl.title}<Pencil size={14} /></p>
                    <p className="t-xs" style={{ whiteSpace: 'pre-wrap', color: 'var(--blue-600)' }}>{hoverTpl.body}</p>
                  </div>
                )}
              </div>
            )}
            {pop === 'kb' && (
              <div className="pop cmp-pop" style={{ bottom: 40, left: 120, width: 264 }}>
                <div className="pop-title">Knowledge Base</div>
                <div className="pop-search"><Search size={16} className="muted" /><input placeholder="Search items" value={q} onChange={(e) => setQ(e.target.value)} /></div>
                <div style={{ padding: '0 4px 4px', maxHeight: 260, overflowY: 'auto' }}>
                  {articles.map((a) => (
                    <button key={a.id} className="pop-item" onClick={() => { setFiles([...files, { article: a.id, name: a.title }]); setPop(null); setQ('') }}>
                      <Book size={16} color="var(--blue-600)" style={{ marginTop: 2, flex: '0 0 auto' }} />
                      <span className="grow"><p>{a.title}</p><p className="t-xs muted ellipsis">{articleUrl(a)}</p></span>
                    </button>
                  ))}
                  <button className="pop-item" style={{ justifyContent: 'center' }} onClick={() => toast('Article editor is not part of this demo')}><Plus size={16} />Add Knowledge Base</button>
                </div>
              </div>
            )}
          </div>
          <div className="send-group" style={{ position: 'relative' }}>
            <button className="btn btn-dark" onClick={() => send()} title="Send (⌘ Enter)">Send Reply</button>
            <button className="btn btn-dark" style={{ padding: '0 8px', marginLeft: 1 }} aria-label="More send options" onClick={() => setPop(pop === 'send' ? null : 'send')}><ChevronDown size={16} /></button>
            {pop === 'send' && (
              <div className="pop menu-pop" style={{ bottom: 40, right: 0 }}>
                <button className="menu-item" onClick={() => send()}>Send reply<kbd>⌘ ↵</kbd></button>
                <button className="menu-item" onClick={() => send(true)}>Send and resolve</button>
                <button className="menu-item" onClick={() => { setPop(null); toast('Reply scheduled for tomorrow 9.00 AM') }}>Schedule send</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
