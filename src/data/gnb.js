// GNB 메뉴 (docs/brief.md 7번 칸 기준)
// 관리자 메뉴는 여기에 넣지 않는다. (나중에 footer 에)

// to: 이동할 화면 주소. 없는 메뉴(고객센터)는 지금 화면의 footer 고객센터로 내려간다.
export const utilMenu = [
  { name: '로그인', to: '/login' },
  { name: '회원가입', to: '/signup' },
  { name: '마이페이지', to: '/mypage' },
  { name: '고객센터' },
]

export const categoryMenu = [
  '전체',
  '수납',
  '주방',
  '욕실',
  '문구',
  '베스트',
  '신상품',
  '1,000원 코너',
]

// count 가 있는 아이콘은 옆에 작은 숫자를 보여 준다. (찜은 Header 가 찜한 개수로 바꾼다. 장바구니는 지금은 가상 값 0)
// to: 이동할 화면 주소. 없는 아이콘(검색)은 상품 목록 화면의 검색창으로 간다.
export const iconMenu = [
  { label: '검색', icon: 'icon-search.svg' },
  { label: '찜', icon: 'icon-heart.svg', count: 0, to: '/mypage' },
  { label: '장바구니', icon: 'icon-cart.svg', count: 0, to: '/cart' },
]
