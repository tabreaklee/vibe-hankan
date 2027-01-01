import { loadProducts } from '../data/productStore.js'
import '../styles/ProductsStatus.css'

// 상품이 나올 자리에 대신 보여 주는 안내: 불러오는 중이거나, 실패했으면 다시 시도 버튼
function ProductsStatus({ status }) {
  const isError = status === 'error'

  return (
    <div className="products-status">
      <p className="products-status__text" role="status">
        {isError
          ? '상품을 불러오지 못했어요. 잠시 후 다시 시도해 주세요'
          : '상품을 불러오는 중이에요'}
      </p>
      {isError && (
        <button type="button" className="products-status__retry" onClick={loadProducts}>
          다시 시도
        </button>
      )}
    </div>
  )
}

export default ProductsStatus
