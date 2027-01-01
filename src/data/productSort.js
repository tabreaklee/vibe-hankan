// 상품 목록 화면의 정렬(sort)과 파는 가격
// 가격은 할인가가 있으면 할인가 기준이다. 값이 같은 상품은 기본순(products 표의 sort_order 순서)을 지킨다.
export const sellingPrice = ({ price, salePrice }) => (salePrice && salePrice < price ? salePrice : price)
const discountRate = (product) => (product.price - sellingPrice(product)) / product.price

export const sortOptions = [
  { id: 'default', name: '기본순', compare: null },
  { id: 'price-asc', name: '낮은 가격순', compare: (a, b) => sellingPrice(a) - sellingPrice(b) },
  { id: 'price-desc', name: '높은 가격순', compare: (a, b) => sellingPrice(b) - sellingPrice(a) },
  { id: 'discount', name: '할인율순', compare: (a, b) => discountRate(b) - discountRate(a) },
]

// 원래 배열은 그대로 두고, 정렬한 새 배열을 돌려준다.
export const sortProducts = (items, sortId) => {
  const option = sortOptions.find((item) => item.id === sortId)
  return option?.compare ? [...items].sort(option.compare) : items
}
