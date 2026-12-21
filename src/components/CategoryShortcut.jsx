import { categories } from '../data/categories.js'
import '../styles/CategoryShortcut.css'

// 배포 주소(base: /vibe-hankan/)에서도 이미지가 보이도록 BASE_URL 을 붙인다.
const imagePath = (file) => `${import.meta.env.BASE_URL}images/temp/${file}`

// 상품 목록 화면이 아직 없어서 눌러도 이동하지 않는 버튼으로 만든다.
function CategoryShortcut() {
  return (
    <section className="section" aria-labelledby="category-title">
      <h2 id="category-title" className="section__title">
        카테고리 바로가기
      </h2>
      <ul className="category__list">
        {categories.map((item) => (
          <li key={item.name}>
            <button type="button" className="category__btn">
              <img src={imagePath(item.icon)} alt="" width="120" height="120" />
              <span className="category__name">{item.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default CategoryShortcut
