import ProductCard from './ProductCard.jsx'
import '../styles/ProductGrid.css'

// 상품 card grid (메인 베스트·신상품, 상품 목록, 상품 상세의 같은 카테고리 상품이 같이 쓴다)
// listSteps: 상세 화면에서 상품 목록까지 '뒤로' 몇 번인지. 목록에서 온 것이 아니면 비운다.
function ProductGrid({ products, listSteps }) {
  return (
    <ul className="product-grid">
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} listSteps={listSteps} />
        </li>
      ))}
    </ul>
  )
}

export default ProductGrid
