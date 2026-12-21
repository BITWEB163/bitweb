import { Link } from 'react-router-dom'

export default function JoinCta() {
  return (
    <section className="section">
      <div className="container">
        <div className="cta">
          <div>
            <p className="mono small accent">// join us</p>
            <h2>経験ゼロでも大丈夫．</h2>
            <p className="muted">作りたいものがある人も，まだない人も．まずは話を聞きに来てください．</p>
          </div>
          <Link to="/join" className="btn btn-primary">
            入部案内を見る
          </Link>
        </div>
      </div>
    </section>
  )
}
