import { Link } from 'react-router-dom'
import ProductGrid from './ProductGrid.jsx'

const MAX_ITEMS = 4 // 메인에서는 섹션마다 최대 4개만 보여 준다

// 메인의 베스트·신상품 섹션에 같이 쓰는 상품 목록 부품
// id: 화면 안 이동 위치, title: 섹션 제목, products: 보여 줄 상품 배열
// moreTo: 상품이 4개보다 많을 때 나오는 '더 보기>' 링크의 주소
// tone: 바탕색 ('sub' 보조색 / 'white' 흰색, global.css 의 .section--…)
function ProductList({ id, title, products, moreTo, tone }) {
  const titleId = `${id}-title`

  return (
    <section id={id} className={`section section--${tone}`} aria-labelledby={titleId}>
      <div className="section__head">
        <h2 id={titleId} className="section__title">
          {title}
        </h2>
        {products.length > MAX_ITEMS && (
          <Link to={moreTo} className="section__more" aria-label={`${title} 더 보기`}>
            더 보기&gt;
          </Link>
        )}
      </div>
      <ProductGrid products={products.slice(0, MAX_ITEMS)} />
    </section>
  )
}

export default ProductList
