import { activities } from '../data/activities'
import ActivityCard from '../components/ActivityCard'
import JoinCta from '../components/JoinCta'

export default function Activities() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <p className="mono small accent">// activities</p>
          <h1>活動紹介</h1>
          <p className="muted">BITCLUSTERの活動の記録です．</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          {activities.length > 0 ? (
            <div className="grid-3">
              {activities.map((a) => (
                <ActivityCard key={a.slug} a={a} />
              ))}
            </div>
          ) : (
            <p className="muted">記事はまだありません．</p>
          )}
        </div>
      </section>
      <JoinCta />
    </>
  )
}
