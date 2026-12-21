import ProductCard from './ProductCard.jsx'
import { products } from '../data/products.js'
import { PRODUCT_LIST_ID } from '../data/sections.js'
import '../styles/ProductList.css'

// hero banner 의 '상품 보러 가기' 버튼이 이 영역(id)으로 이동한다.
function ProductList() {
  return (
    <section
      id={PRODUCT_LIST_ID}
      className="product-list"
      aria-labelledby="product-list-title"
    >
      <h2 id="product-list-title" className="product-list__title">
        상품 목록
      </h2>
      <ul className="product-list__grid">
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  )
}

export default ProductList
