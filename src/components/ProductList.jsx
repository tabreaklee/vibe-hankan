import ProductGrid from './ProductGrid.jsx'

// 메인의 베스트·신상품 섹션에 같이 쓰는 상품 목록 부품
// id: 화면 안 이동 위치, title: 섹션 제목, products: 보여 줄 상품 배열
function ProductList({ id, title, products }) {
  const titleId = `${id}-title`

  return (
    <section id={id} className="section" aria-labelledby={titleId}>
      <h2 id={titleId} className="section__title">
        {title}
      </h2>
      <ProductGrid products={products} />
    </section>
  )
}

export default ProductList
