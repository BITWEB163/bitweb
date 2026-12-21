import { useEffect, useRef, useState } from 'react'
import { advisors, members, publicMembers } from '../data/members'

// メンバーのカード一覧（トップとメンバーページで共用）．
// 活動紹介のカードと同じく，上に写真，下に文字の配置．
// scroll=true で横スクロール（トップ用），false で格子状（メンバーページ用）．
export default function MemberCards({ scroll = false }: { scroll?: boolean }) {
  const hidden = members.length - (publicMembers.length - advisors.filter((a) => a.consent).length)
  const ref = useRef<HTMLDivElement>(null)
  // はみ出しているときだけ ←→ ボタンを出す
  const [overflow, setOverflow] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!scroll || !el) return
    const check = () => setOverflow(el.scrollWidth > el.clientWidth + 1)
    const ro = new ResizeObserver(check)
    ro.observe(el)
    check()
    return () => ro.disconnect()
  }, [scroll])
  const move = (dir: 1 | -1) => {
    const el = ref.current
    if (!el) return
    const card = el.firstElementChild as HTMLElement | null
    const step = card ? card.offsetWidth + 16 : el.clientWidth
    el.scrollBy({ left: dir * step, behavior: 'smooth' })
  }
  const list = (
    <div
      ref={ref}
      className={scroll ? 'h-scroll' : 'grid-3'}
      tabIndex={scroll ? 0 : undefined}
      aria-label={scroll ? 'メンバー一覧（横にスクロール）' : undefined}
    >
      {publicMembers.map((m) => (
        <div key={m.name} className="card member-card">
          <div className="thumb member-thumb">
            {m.photo ? (
              <img src={`images/members/${m.photo}`} alt={`${m.name}の写真`} loading="lazy" />
            ) : (
              <span className="initial">{m.name.replace(/\s/g, '').slice(0, 1)}</span>
            )}
          </div>
          <div className="activity-body">
            <span className="mono small accent">{m.role}</span>
            {m.kana && <span className="kana">{m.kana}</span>}
            <h3>{m.name}</h3>
            {m.bio && <p className="muted bio">{m.bio}</p>}
          </div>
        </div>
      ))}
      <div className="card member-card member-you">
        <div className="thumb member-thumb">
          <span className="initial">?</span>
        </div>
        <div className="activity-body">
          <span className="mono small accent">new bit</span>
          <h3>次はあなた</h3>
          <p className="muted">{hidden > 0 ? `ほか ${hidden} 人が活動中．` : ''}新しいBitを募集しています．</p>
        </div>
      </div>
    </div>
  )
  if (!scroll) return list
  return (
    <div className="h-scroll-wrap">
      {list}
      {overflow && (
      <div className="h-scroll-nav">
        <button type="button" className="nav-btn" aria-label="前へ" onClick={() => move(-1)}>
          ←
        </button>
        <button type="button" className="nav-btn" aria-label="次へ" onClick={() => move(1)}>
          →
        </button>
      </div>
      )}
    </div>
  )
}
