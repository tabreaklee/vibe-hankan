// 가격을 화면에 보여 줄 때 쓰는 계산 (상품 card 와 상품 상세 화면이 같이 쓴다)
export const won = (price) => `${price.toLocaleString('ko-KR')}원`

// 할인율(%): 할인 중이 아니면 0. 실제보다 크게 보이지 않게 소수점은 버린다.
export const discountPercent = ({ price, salePrice }) =>
  salePrice && salePrice < price ? Math.floor(((price - salePrice) * 100) / price) : 0
