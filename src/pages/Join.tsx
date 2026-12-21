import { site } from '../data/site'

const steps = [
  { n: '1', title: 'フォームに回答', text: '名前と連絡先を入力するだけ．1分で終わります．' },
  { n: '2', title: 'メンバーから連絡', text: '代表から，活動の詳しい案内を送ります．' },
  { n: '3', title: 'まずは見学', text: '雰囲気を見てから入部を決めてOKです．' },
]

const forWho = [
  'プログラミングを始めてみたい',
  '授業以外で何か作ってみたい',
  'チームで開発する経験を積みたい',
  '作りたいゲームやアプリがある',
]

export default function Join() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <p className="mono small accent">// join</p>
          <h1>入部案内</h1>
          <p className="muted">学年・学科・経験は問いません．</p>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <h2>こんな人を待っています</h2>
          <ul className="checklist">
            {forWho.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>

          <h2>入部までの流れ</h2>
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.n}>
                <span className="step-n mono">{s.n}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p className="muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="join-box">
            {site.joinUrl ? (
              <a className="btn btn-primary btn-lg" href={site.joinUrl} target="_blank" rel="noreferrer">
                入部フォームを開く
              </a>
            ) : (
              <p className="muted">入部フォームは準備中です．</p>
            )}
            {site.contactUrl && (
              <a className="btn btn-ghost" href={site.contactUrl} target="_blank" rel="noreferrer">
                問い合わせる
              </a>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
