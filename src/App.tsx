import './App.css'
import { Routes, Route } from 'react-router-dom';
import { HomePage } from './pages/HomePage'
import { Footer } from './components/Footer'
import { About } from './pages/About'
import { NavBar } from './components/NavBar'
import { CartDrawer } from './components/CartDrawer'
import { CartProvider } from './context/CartContext'

function App() {
  return (
    <CartProvider>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <CartDrawer />
      <Footer />
    </CartProvider>
  )
}

export default App


