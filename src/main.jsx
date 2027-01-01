import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import './styles/theme.css'
import './styles/global.css'
import App from './App.jsx'
import { loadProducts } from './data/productStore.js'

// 사이트가 열릴 때 상품을 한 번 불러온다.
loadProducts()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* useTransitions={false}: 주소가 바뀌면 화면도 바로 바뀐다. (GNB 검색 아이콘 → 검색창 초점에 필요) */}
    <HashRouter useTransitions={false}>
      <App />
    </HashRouter>
  </StrictMode>,
)
