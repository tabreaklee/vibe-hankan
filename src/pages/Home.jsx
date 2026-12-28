import HeroBanner from '../components/HeroBanner.jsx'
import CategoryShortcut from '../components/CategoryShortcut.jsx'
import ProductList from '../components/ProductList.jsx'
import GuideSteps from '../components/GuideSteps.jsx'
import { bestProducts, newProducts } from '../data/products.js'
import { productsPath } from '../data/productTabs.js'
import { BEST_ID, NEW_ID } from '../data/sections.js'

// 메인 섹션 순서 (docs/brief.md 6번):
// GNB(App.jsx) → hero 배너 → 카테고리 바로가기 → 베스트 → 신상품 → 이용 안내 → footer(App.jsx)
function Home() {
  return (
    <main className="home">
      <HeroBanner />
      <CategoryShortcut />
      <ProductList
        id={BEST_ID}
        title="베스트"
        products={bestProducts}
        moreTo={productsPath('베스트')}
        tone="white"
      />
      <ProductList
        id={NEW_ID}
        title="신상품"
        products={newProducts}
        moreTo={productsPath('신상품')}
        tone="sub"
      />
      <GuideSteps />
    </main>
  )
}

export default Home
