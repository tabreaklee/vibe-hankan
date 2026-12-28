import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Products from './pages/Products.jsx'
import TopBanner from './components/TopBanner.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'

function App() {
  return (
    <>
      <ScrollToTop />
      {/* 모든 화면 맨 위(GNB 위)에 나온다. X 를 누르면 사라진다 */}
      <TopBanner />
      {/* 모든 화면 맨 위에 나온다 */}
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
      </Routes>
      {/* 모든 화면 맨 아래에 나온다 */}
      <Footer />
    </>
  )
}

export default App
