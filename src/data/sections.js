// 화면 안에서 이동할 위치 이름(id)
export const BEST_ID = 'best'
export const NEW_ID = 'new'

// footer 의 고객센터. GNB 의 고객센터를 누르면 여기로 내려간다.
export const CUSTOMER_ID = 'customer-center'
export const scrollToCustomerCenter = () => {
  document.getElementById(CUSTOMER_ID)?.scrollIntoView({ behavior: 'smooth' })
}

// 상품 목록 화면의 검색창. GNB 의 검색 아이콘을 누르면 여기로 온다.
export const SEARCH_ID = 'product-search'
