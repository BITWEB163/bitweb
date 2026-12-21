import { useEffect } from 'react'

// 画面に入った要素をふわっと表示する（ページ切り替えのたびに付け直す）．
// 動きを減らす設定の人や IntersectionObserver がない環境では何もしない＝最初から表示．
const SELECTOR = [
  '.page-head .container > *',
  '.section-head',
  '.section h2',
  '.card',
  '.cta',
  '.checklist li',
  '.steps li',
  '.join-box',
  '.prose > *',
  '.article-title',
].join(',')

export function useReveal(key: string) {
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const done = (el: HTMLElement) => {
      el.classList.remove('reveal', 'is-in')
      el.style.transitionDelay = ''
    }
    const els = Array.from(document.querySelectorAll<HTMLElement>(`main :is(${SELECTOR})`))
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          const el = e.target as HTMLElement
          el.classList.add('is-in')
          io.unobserve(el)
          // 出終わったら後片付け（ホバー時の動きが遅れないように）
          window.setTimeout(() => done(el), 1000)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    els.forEach((el) => {
      // 同じ親の中で順番にずらして出す
      const i = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0
      el.style.transitionDelay = `${Math.min(i, 5) * 70}ms`
      el.classList.add('reveal')
      io.observe(el)
    })
    // 保険：見えるはずの場所にあるのに出ていない要素を1.5秒後に表示する
    // （埋め込み表示などで IntersectionObserver が反応しない環境で，画面が真っ白にならないように）
    const t = window.setTimeout(() => {
      const h = window.innerHeight
      els.forEach((el) => {
        if (!el.classList.contains('reveal') || el.classList.contains('is-in')) return
        const r = el.getBoundingClientRect()
        if (r.bottom > 0 && r.top < h) {
          el.classList.add('is-in')
          window.setTimeout(() => done(el), 1000)
        }
      })
    }, 1500)
    return () => {
      io.disconnect()
      window.clearTimeout(t)
    }
  }, [key])
}
