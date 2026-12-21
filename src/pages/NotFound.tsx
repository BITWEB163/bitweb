import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section">
      <div className="container narrow center">
        <p className="mono accent">404</p>
        <h1>ページが見つかりません</h1>
        <Link to="/" className="btn btn-ghost">
          トップへ戻る
        </Link>
      </div>
    </section>
  )
}
