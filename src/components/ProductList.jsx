import { useCallback, useState } from 'react'
import ProductCard from './ProductCard.jsx'
import ProductModal from './ProductModal.jsx'
import '../styles/ProductList.css'

// 베스트·신상품 섹션에 같이 쓰는 상품 목록 부품
// id: 화면 안 이동 위치, title: 섹션 제목, products: 보여 줄 상품 배열
// card 를 누르면 그 상품의 상세 modal 을 연다.
function ProductList({ id, title, products }) {
  const titleId = `${id}-title`
  // selected: 열린 상품 / opener: 눌렀던 card (닫히면 여기로 초점을 돌려준다)
  const [selected, setSelected] = useState(null)
  const [opener, setOpener] = useState(null)
  const openModal = useCallback((product, card) => {
    setOpener(card)
    setSelected(product)
  }, [])
  const closeModal = useCallback(() => setSelected(null), [])

  return (
    <section id={id} className="section" aria-labelledby={titleId}>
      <h2 id={titleId} className="section__title">
        {title}
      </h2>
      <ul className="product-list__grid">
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} onSelect={openModal} />
          </li>
        ))}
      </ul>

      {selected && <ProductModal product={selected} onClose={closeModal} returnFocusTo={opener} />}
    </section>
  )
}

export default ProductList
