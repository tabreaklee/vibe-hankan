import { PRODUCT_LIST_ID } from '../data/sections.js'
import '../styles/HeroBanner.css'

// 배포 주소(base: /vibe-hankan/)에서도 이미지가 보이도록 BASE_URL 을 붙인다.
const heroImage = `${import.meta.env.BASE_URL}images/temp/hero-1.svg`

function HeroBanner() {
  // HashRouter 는 주소의 # 을 화면 이동에 쓰므로, href="#..." 대신 스크롤 함수로 이동한다.
  const scrollToProducts = () => {
    const target = document.getElementById(PRODUCT_LIST_ID)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section className="hero" aria-labelledby="hero-title">
      <img className="hero__bg" src={heroImage} alt="" />
      <div className="hero__inner">
        <h2 id="hero-title" className="hero__title">
          천 원부터 채우는 내 방
        </h2>
        <p className="hero__desc">
          자취·1인 가구를 위한 1,000~5,000원 생활잡화, 휴대폰으로 빠르게 골라 담아요.
        </p>
        <button type="button" className="hero__btn" onClick={scrollToProducts}>
          상품 보러 가기
        </button>
      </div>
    </section>
  )
}

export default HeroBanner
