import { Link, useParams } from 'react-router-dom'
import { findActivity, formatDate } from '../data/activities'
import JoinCta from '../components/JoinCta'
import NotFound from './NotFound'

export default function ActivityDetail() {
  const { slug = '' } = useParams()
  const a = findActivity(slug)
  if (!a) return <NotFound />
  return (
    <>
      <article className="section">
        <div className="container narrow">
          <Link to="/activities" className="mono small muted back">
            ← 活動紹介
          </Link>
          <time className="mono small accent">{formatDate(a.date)}</time>
          <h1 className="article-title">{a.title}</h1>
          {/* 記事はリポジトリ内のmdファイル（メンバーのみがPRで追加）なので，そのままHTMLとして表示する */}
          <div className="prose" dangerouslySetInnerHTML={{ __html: a.html }} />
        </div>
      </article>
      <JoinCta />
    </>
  )
}
