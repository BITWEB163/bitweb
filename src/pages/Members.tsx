import { members } from '../data/members'
import MemberCards from '../components/MemberCards'
import JoinCta from '../components/JoinCta'

export default function Members() {
  return (
    <>
      <section className="page-head">
        <div className="container">
          <p className="mono small accent">// members</p>
          <h1>メンバー</h1>
          <p className="muted">いま {members.length} 人で活動しています．</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <MemberCards />
        </div>
      </section>
      <JoinCta />
    </>
  )
}
