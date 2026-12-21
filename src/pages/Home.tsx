import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../data/site'
import { activities, formatDate } from '../data/activities'
import ActivityCard from '../components/ActivityCard'
import JoinCta from '../components/JoinCta'
import MemberCards from '../components/MemberCards'
import { members } from '../data/members'

const pillars = [
  { tag: '01', title: 'Web制作', text: 'サークルの公式サイトをはじめ，Webページやアプリをチームで作ります．' },
  { tag: '02', title: 'ハッカソン出場', text: '学外のハッカソンやアイデアソンに出場し，短い期間でアイデアを形にして発表します．' },
  { tag: '03', title: 'チーム開発', text: 'GitHubでのIssue・PR運用など，実務に近い開発の流れを体験できます．' },
]

// ヒーローのドット．1が点灯したbit．
const grid = [
  '0110110011',
  '1101011010',
  '0111001101',
  '1010110110',
  '0101101011',
]

export default function Home() {
  const latest = activities.slice(0, 3)
  // ドットをクリックした位置から波紋を広げる．クリックのたびに波紋が1つ増え，重なって広がる
  const [waves, setWaves] = useState<{ id: number; r: number; c: number }[]>([])
  const nextId = useRef(0)
  const bitsRef = useRef<HTMLDivElement>(null)
  const addWave = (r: number, c: number) => {
    const id = nextId.current++
    setWaves((ws) => [...ws.slice(-7), { id, r, c }]) // 同時に出す波紋は最大8つ
    // 波紋が端まで届いて消えたら片付ける（CSSの --rip-step / --rip-dur から時間を計算）
    const css = bitsRef.current ? getComputedStyle(bitsRef.current) : null
    const ms = (v: string | undefined, def: number) => {
      const t = (v ?? '').trim()
      return t.endsWith('ms') ? parseFloat(t) : t.endsWith('s') ? parseFloat(t) * 1000 : def
    }
    const step = ms(css?.getPropertyValue('--rip-step'), 140)
    const dur = ms(css?.getPropertyValue('--rip-dur'), 1100)
    const far = Math.max(
      ...[0, grid.length - 1].flatMap((rr) => [0, grid[0].length - 1].map((cc) => Math.hypot(rr - r, cc - c))),
    )
    window.setTimeout(() => setWaves((ws) => ws.filter((w) => w.id !== id)), far * step + dur + 100)
  }
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <h1>
              {site.catchcopy.split('，').map((s, i, arr) => (
                <span key={i} className="line">
                  {s}
                  {i < arr.length - 1 ? '，' : ''}
                </span>
              ))}
            </h1>
            <p className="lead">{site.lead}</p>
            <div className="hero-actions">
              <Link to="/join" className="btn btn-primary">
                入部する
              </Link>
              <Link to="/activities" className="btn btn-ghost">
                活動を見る
              </Link>
            </div>
          </div>
          <div className="bits" aria-hidden="true" ref={bitsRef}>
            {grid.map((row, r) =>
              [...row].map((c, i) => (
                <span
                  key={`${r}-${i}`}
                  className={c === '1' ? 'bit on' : 'bit'}
                  style={{ animationDelay: `${((r * 10 + i) * 37) % 1600}ms` }}
                  onClick={() => addWave(r, i)}
                >
                  {waves.map((w) => (
                    <i
                      key={w.id}
                      className="ripple"
                      style={{ ['--d' as string]: Math.hypot(r - w.r, i - w.c).toFixed(2) }}
                    />
                  ))}
                </span>
              )),
            )}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="mono small accent">// what we do</p>
          <h2>活動内容</h2>
          <div className="grid-3">
            {pillars.map((p) => (
              <div key={p.tag} className="card">
                <span className="mono accent">{p.tag}</span>
                <h3>{p.title}</h3>
                <p className="muted">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="mono small accent">// members</p>
              <h2>メンバー</h2>
            </div>
            <p className="muted small">いま {members.length} 人で活動中</p>
          </div>
          <MemberCards scroll />
          <div className="center">
            <Link to="/members" className="btn btn-ghost">
              メンバーをすべて見る
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="mono small accent">// latest</p>
              <h2>最新の活動</h2>
            </div>
            {latest[0] && <p className="muted small">最終更新 {formatDate(latest[0].date)}</p>}
          </div>
          {latest.length > 0 ? (
            <div className="grid-3">
              {latest.map((a) => (
                <ActivityCard key={a.slug} a={a} />
              ))}
            </div>
          ) : (
            <p className="muted">記事はまだありません．</p>
          )}
          <div className="center">
            <Link to="/activities" className="btn btn-ghost">
              活動紹介をすべて見る
            </Link>
          </div>
        </div>
      </section>

      <JoinCta />
    </>
  )
}
