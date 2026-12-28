import { products, bestProducts, newProducts } from './products.js'

// 상품 목록 화면의 카테고리 tab
// id: 주소에 남는 이름 (예: #/products?tab=storage) / name: 화면에 보이는 이름 / items: 보여 줄 상품
const byCategory = (category) => products.filter((product) => product.category === category)

export const productTabs = [
  { id: 'all', name: '전체', items: products },
  { id: 'storage', name: '수납', items: byCategory('수납') },
  { id: 'kitchen', name: '주방', items: byCategory('주방') },
  { id: 'bath', name: '욕실', items: byCategory('욕실') },
  { id: 'stationery', name: '문구', items: byCategory('문구') },
  { id: 'best', name: '베스트', items: bestProducts },
  { id: 'new', name: '신상품', items: newProducts },
]

// 주소의 tab 이름으로 tab 을 찾는다. 없거나 잘못된 이름이면 '전체'
export const findTab = (id) => productTabs.find((tab) => tab.id === id) ?? productTabs[0]

// 가격대 버튼. id: 주소에 남는 값 (예: ?price=1000) / price: 파는 가격 (null 이면 모든 가격)
export const priceFilters = [
  { id: 'all', name: '전체', price: null },
  { id: '1000', name: '1,000원', price: 1000 },
  { id: '2000', name: '2,000원', price: 2000 },
  { id: '3000', name: '3,000원', price: 3000 },
  { id: '5000', name: '5,000원', price: 5000 },
]

// 주소의 가격대로 버튼을 찾는다. 없거나 잘못된 값이면 '전체'
export const findPrice = (id) => priceFilters.find((item) => item.id === id) ?? priceFilters[0]

// tab 과 가격대로 상품 목록 화면 주소를 만든다. '전체'는 주소에 쓰지 않는다.
export const productsUrl = ({ tab = 'all', price = 'all' }) => {
  const params = new URLSearchParams()
  if (tab !== 'all') params.set('tab', tab)
  if (price !== 'all') params.set('price', price)
  const search = params.toString()
  return search ? `/products?${search}` : '/products'
}

// 메뉴 이름(예: '수납', '1,000원 코너')으로 상품 목록 화면 주소를 만든다.
export const DEAL_MENU = '1,000원 코너'
export const productsPath = (name) =>
  name === DEAL_MENU
    ? productsUrl({ price: '1000' })
    : productsUrl({ tab: productTabs.find((tab) => tab.name === name)?.id })

// 지금 주소와 같은 카테고리 메뉴 이름. 상품 목록 화면이 아니면 null
// 전체 tab 에서 1,000원만 볼 때는 '1,000원 코너', 나머지는 선택된 tab 과 같은 메뉴
export const currentCategory = (pathname, search) => {
  if (pathname !== '/products') return null
  const params = new URLSearchParams(search)
  const tab = findTab(params.get('tab'))
  return tab.id === 'all' && params.get('price') === '1000' ? DEAL_MENU : tab.name
}
