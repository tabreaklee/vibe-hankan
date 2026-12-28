import { Link } from 'react-router-dom'
import '../styles/SimplePage.css'

// 없는 주소로 들어왔을 때의 화면
function NotFound() {
  return (
    <main className="section simple-page">
      <h1 className="section__title">페이지를 찾을 수 없습니다</h1>
      <Link to="/" className="simple-page__btn">
        메인으로 가기
      </Link>
    </main>
  )
}

export default NotFound
