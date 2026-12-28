import '../styles/SimplePage.css'

// 아직 내용이 없는 화면의 공통 틀: 화면 제목과 안내 문구만 보여 준다.
function ComingSoon({ title }) {
  return (
    <main className="section simple-page">
      <h1 className="section__title">{title}</h1>
      <p className="simple-page__text">준비 중입니다</p>
    </main>
  )
}

export default ComingSoon
