import Header from '../components/Header.jsx'
import HeroBanner from '../components/HeroBanner.jsx'
import CategoryShortcut from '../components/CategoryShortcut.jsx'
import ProductList from '../components/ProductList.jsx'
import GuideSteps from '../components/GuideSteps.jsx'
import { bestProducts, newProducts } from '../data/products.js'
import { BEST_ID, NEW_ID } from '../data/sections.js'
import '../styles/Home.css'

// 메인 섹션 순서 (docs/brief.md 6번):
// GNB → hero 배너 → 카테고리 바로가기 → 베스트 → 신상품 → 이용 안내 → footer(App.jsx)
function Home() {
  return (
    <>
      <Header />
      <main className="home">
        <HeroBanner />
        <CategoryShortcut />
        <ProductList id={BEST_ID} title="베스트" products={bestProducts} />
        <ProductList id={NEW_ID} title="신상품" products={newProducts} />
        <GuideSteps />
      </main>
    </>
  )
}

export default Home
