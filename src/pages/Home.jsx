import Header from '../components/Header.jsx'
import HeroBanner from '../components/HeroBanner.jsx'
import ProductList from '../components/ProductList.jsx'
import GuideSteps from '../components/GuideSteps.jsx'
import '../styles/Home.css'

function Home() {
  return (
    <>
      <Header />
      <HeroBanner />
      <ProductList />
      <GuideSteps />
      <main className="home">
        <h1>한칸살림 준비 중</h1>
      </main>
    </>
  )
}

export default Home
