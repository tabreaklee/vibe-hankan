// GNB 메뉴 (docs/brief.md 7번 칸 기준)
// 관리자 메뉴는 여기에 넣지 않는다. (나중에 footer 에)

export const utilMenu = ['로그인', '회원가입', '마이페이지', '고객센터']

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
export const iconMenu = [
  { label: '검색', icon: 'icon-search.svg' },
  { label: '찜', icon: 'icon-heart.svg', count: 0 },
  { label: '장바구니', icon: 'icon-cart.svg', count: 0 },
]
