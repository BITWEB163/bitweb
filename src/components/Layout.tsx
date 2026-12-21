import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { site } from '../data/site'
import Logo from './Logo'
import { useReveal } from './useReveal'

const nav = [
  { to: '/activities', label: '活動紹介' },
  { to: '/members', label: 'メンバー' },
]

export default function Layout() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useReveal(pathname)

  // スクロールしたらヘッダーに影を付ける
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="BITCLUSTER トップへ">
            <Logo />
            <span>{site.name}</span>
          </Link>
          <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="メイン">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to}>
                {n.label}
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            {/* 要件F4：全ページ共通の入部導線 */}
            <Link to="/join" className="btn btn-primary btn-sm">
              入部する
            </Link>
            <button
              className="menu-btn"
              aria-label="メニュー"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <main key={pathname} className="page-fade">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <div className="brand">
              <Logo />
              <span>{site.name}</span>
            </div>
            <p className="muted small">{site.university}</p>
          </div>
          <div className="footer-links">
            <Link to="/activities">活動紹介</Link>
            <Link to="/members">メンバー</Link>
            <Link to="/join">入部案内</Link>
            <a href={site.githubUrl} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>
        <div className="container">
          <p className="muted small">© {new Date().getFullYear()} BITCLUSTER</p>
        </div>
      </footer>
    </>
  )
}
