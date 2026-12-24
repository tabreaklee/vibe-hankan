import { useCallback, useState } from 'react'
import ProductCard from './ProductCard.jsx'
import ProductModal from './ProductModal.jsx'
import '../styles/ProductGrid.css'

// 상품 card grid 와 상세 modal (메인 베스트·신상품, 상품 목록 화면이 같이 쓴다)
// card 를 누르면 그 상품의 상세 modal 을 연다.
function ProductGrid({ products }) {
  // selected: 열린 상품 / opener: 눌렀던 card (닫히면 여기로 초점을 돌려준다)
  const [selected, setSelected] = useState(null)
  const [opener, setOpener] = useState(null)
  const openModal = useCallback((product, card) => {
    setOpener(card)
    setSelected(product)
  }, [])
  const closeModal = useCallback(() => setSelected(null), [])

  return (
    <>
      <ul className="product-grid">
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} onSelect={openModal} />
          </li>
        ))}
      </ul>

      {selected && <ProductModal product={selected} onClose={closeModal} returnFocusTo={opener} />}
    </>
  )
}

export default ProductGrid
