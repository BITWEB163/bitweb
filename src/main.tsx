import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, MemoryRouter } from 'react-router-dom'
import App from './App'
import './styles.css'

// 本番：GitHub Pages はSPAの直リンクで404を返すため，HashRouter（#/...）を使う．
// デモ（VITE_DEMO=1）：URLを使えない埋め込み環境向けに MemoryRouter を使う．
const Router = import.meta.env.VITE_DEMO ? MemoryRouter : HashRouter

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>,
)
