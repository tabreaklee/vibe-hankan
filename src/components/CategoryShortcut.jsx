import { Link } from 'react-router-dom'
import { categories } from '../data/categories.js'
import { productsPath } from '../data/productTabs.js'
import '../styles/CategoryShortcut.css'

// 배포 주소(base: /vibe-hankan/)에서도 이미지가 보이도록 BASE_URL 을 붙인다.
const imagePath = (file) => `${import.meta.env.BASE_URL}images/temp/${file}`

// 누르면 상품 목록 화면의 그 카테고리 tab 으로 이동한다.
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
    </section>
  )
}

export default CategoryShortcut
