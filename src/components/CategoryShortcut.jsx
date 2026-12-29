import { Link } from 'react-router-dom'
import { categories } from '../data/categories.js'
import { DEAL_MENU, priceFilters, productsPath, productsUrl } from '../data/productTabs.js'
import '../styles/CategoryShortcut.css'

// 배포 주소(base: /vibe-hankan/)에서도 이미지가 보이도록 BASE_URL 을 붙인다.
const imagePath = (file) => `${import.meta.env.BASE_URL}images/temp/${file}`

// 가격대 버튼: 상품 목록 화면의 가격대에서 '전체'만 뺀다. 1,000원은 GNB 와 같은 이름으로 보여 준다.
const priceLinks = priceFilters
  .filter(({ price }) => price !== null)
  .map(({ id, name, price }) => ({ id, name: price === 1000 ? DEAL_MENU : name, to: productsUrl({ price: id }) }))

// 카테고리를 누르면 상품 목록 화면의 그 tab 으로, 가격대를 누르면 그 가격대를 고른 채로 이동한다.
function CategoryShortcut() {
  return (
    <section className="section section--sub" aria-labelledby="category-title">
      <h2 id="category-title" className="section__title">
        카테고리 바로가기
      </h2>
      <ul className="category__list">
        {categories.map((item) => (
          <li key={item.name}>
            <Link to={productsPath(item.name)} className="category__btn">
              <img src={imagePath(item.icon)} alt="" width="120" height="120" />
              <span className="category__name">{item.name}</span>
            </Link>
          </li>
        ))}
      </ul>
      <ul className="category__prices" aria-label="가격대 바로가기">
        {priceLinks.map((item) => (
          <li key={item.id}>
            <Link to={item.to} className="category__price">
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default CategoryShortcut
