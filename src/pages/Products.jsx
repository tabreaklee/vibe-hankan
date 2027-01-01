import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import PillLinks from '../components/PillLinks.jsx'
import ProductGrid from '../components/ProductGrid.jsx'
import ProductsStatus from '../components/ProductsStatus.jsx'
import SearchBox from '../components/SearchBox.jsx'
import SortSelect from '../components/SortSelect.jsx'
import { useProducts } from '../data/productStore.js'
import { findPrice, findTab, priceFilters, productTabs, productsUrl } from '../data/productTabs.js'
import { sellingPrice, sortProducts } from '../data/productSort.js'
import '../styles/Products.css'

const PAGE_SIZE = 12 // 처음에 보여 주는 개수이자, '더보기'를 누를 때마다 늘어나는 개수

// 주소 기록마다 기억한 검색어·정렬·보여 준 개수. 상세 화면에서 '뒤로' 오면 되살린다. (새로고침하면 비워진다)
const savedLists = new Map()

// 상품 목록 화면 (#/products)
// 고른 tab 과 가격대는 주소(?tab=storage&price=1000)에서 읽으므로 새로고침해도 그대로다.
function Products() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { status, products } = useProducts()
  const tab = findTab(searchParams.get('tab'))
  const price = findPrice(searchParams.get('price'))
  const { key } = useLocation()
  const [saved] = useState(() => savedLists.get(key))
  // 검색어와 고른 정렬. tab 을 바꿔도 이 화면에 있는 동안은 유지된다.
  const [sortId, setSortId] = useState(saved?.sortId ?? 'default')
  const [query, setQuery] = useState(saved?.query ?? '')

  // tab 의 상품 중 상품명에 검색어가 들어 있고(앞뒤 빈칸과 영문 대소문자는 구분하지 않는다)
  // 고른 가격대인 것만 (할인가가 있으면 할인가 기준)
  const keyword = query.trim()
  const tabItems = products.filter(tab.match)
  const found = tabItems.filter(
    (item) =>
      item.name.toLowerCase().includes(keyword.toLowerCase()) &&
      (price.price === null || sellingPrice(item) === price.price),
  )

  // 보여 줄 개수. 조건(tab, 가격대, 검색어)이 바뀌면 다시 12개부터 보여 준다. (정렬은 그대로)
  const condition = `${tab.id}/${price.id}/${keyword}`
  const [lastCondition, setLastCondition] = useState(condition)
  const [visibleCount, setVisibleCount] = useState(saved?.visibleCount ?? PAGE_SIZE)
  if (condition !== lastCondition) {
    setLastCondition(condition)
    setVisibleCount(PAGE_SIZE)
  }

  useEffect(() => {
    savedLists.set(key, { query, sortId, visibleCount })
  }, [key, query, sortId, visibleCount])

  // 더보기: 12개 더 보여 주고, 새로 나온 첫 상품에 초점을 둔다. (버튼이 사라져도 키보드로 이어서 볼 수 있게)
  const showMore = () => {
    flushSync(() => setVisibleCount(visibleCount + PAGE_SIZE))
    document.querySelectorAll('.products .product-card')[visibleCount]?.focus({ preventScroll: true })
  }

  // tab 을 바꾸면 가격대는 그대로, 가격대를 바꾸면 tab 은 그대로 둔다.
  const tabLinks = productTabs.map(({ id, name }) => ({
    id,
    name,
    to: productsUrl({ tab: id, price: price.id }),
  }))
  const priceLinks = priceFilters.map(({ id, name }) => ({
    id,
    name,
    to: productsUrl({ tab: tab.id, price: id }),
  }))

  // 조건 지우기: tab, 검색어, 가격대를 모두 처음으로 (정렬은 그대로)
  const clearFilters = () => {
    setQuery('')
    navigate('/products')
  }

  // 보여 줄 상품이 없을 때의 안내
  const isPriceEmpty = tabItems.length > 0 && price.price !== null
  let emptyText = '검색 결과가 없습니다.'
  if (tabItems.length === 0) emptyText = '준비 중인 상품입니다'
  else if (isPriceEmpty) emptyText = '조건에 맞는 상품이 없습니다'

  return (
    <main className="section products">
      <h1 className="section__title">전체 상품</h1>
      <PillLinks label="상품 카테고리" items={tabLinks} currentId={tab.id} />
      {/* 넓은 화면: 검색창 옆에 가격대 / 휴대폰: 검색창 아래에 가격대 */}
      <div className="products__filters">
        <SearchBox value={query} onChange={setQuery} />
        <PillLinks label="가격대" items={priceLinks} currentId={price.id} />
      </div>
      {status === 'ready' ? (
        <>
          {/* 왼쪽: 결과 개수 / 오른쪽: 정렬 */}
          <div className="products__bar">
            <p className="products__count" aria-live="polite">
              {keyword ? `${tab.name} · ${keyword}` : tab.name} {found.length}개
            </p>
            <SortSelect value={sortId} onChange={setSortId} />
          </div>
          {found.length > 0 ? (
            <>
              <ProductGrid products={sortProducts(found, sortId).slice(0, visibleCount)} listSteps={1} />
              {/* 다 보이면 버튼은 사라진다 */}
              {found.length > visibleCount && (
                <button type="button" className="products__more" onClick={showMore}>
                  더보기({visibleCount}/{found.length})
                </button>
              )}
            </>
          ) : (
            <div className="products__empty">
              <p className="products__empty-text">{emptyText}</p>
              {isPriceEmpty && (
                <button type="button" className="products__clear" onClick={clearFilters}>
                  조건 지우기
                </button>
              )}
            </div>
          )}
        </>
      ) : (
        <ProductsStatus status={status} />
      )}
    </main>
  )
}

export default Products
