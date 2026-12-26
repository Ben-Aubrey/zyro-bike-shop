import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Motion from './components/Motion'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import Bikes from './pages/Bikes'
import BikeDetail from './pages/BikeDetail'
import Inspiration from './pages/Inspiration'
import Gallery from './pages/Gallery'
import About from './pages/About'
import Account from './pages/Account'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-ink">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ScrollToTop />
      <Nav />
      <Motion className="flex flex-1 flex-col">
        <main id="main" className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/bikes" element={<Bikes />} />
            <Route path="/bikes/:slug" element={<BikeDetail />} />
            <Route path="/inspiration" element={<Inspiration />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/about" element={<About />} />
            <Route path="/account" element={<Account />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </Motion>
    </div>
  )
}
