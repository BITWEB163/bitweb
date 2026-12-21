import { Link } from 'react-router-dom'
import { type Activity, formatDate } from '../data/activities'
import Logo from './Logo'

export default function ActivityCard({ a }: { a: Activity }) {
  return (
    <Link to={`/activities/${a.slug}`} className="card activity-card">
      <div className="thumb">
        {a.image ? <img src={a.image} alt="" loading="lazy" /> : <Logo size={40} />}
      </div>
      <div className="activity-body">
        <time className="mono small accent">{formatDate(a.date)}</time>
        <h3>{a.title}</h3>
        {a.summary && <p className="muted">{a.summary}</p>}
        <span className="more mono small">read →</span>
      </div>
    </Link>
  )
}
