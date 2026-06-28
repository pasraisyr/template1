import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";

export const NavBar = () => {
  const location = useLocation();
  const { cartCount, setIsCartOpen } = useCart();

  // Helper function to check if path is active
  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname === path;
  };

  return (
    <header className="header">
      <div className="container navbar">
        {/* Brand Logo */}
        <Link to="/" className="logo">
          LUMINA<span className="logo-dot"></span>
        </Link>

        {/* Navigation Links */}
        <nav>
          <ul className="nav-links">
            <li>
              <Link to="/" className={isActive('/') ? 'active' : ''}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/" className={isActive('/products') ? 'active' : ''}>
                Products
              </Link>
            </li>
            <li>
              <Link to="/about" className={isActive('/about') ? 'active' : ''}>
                Contact Us
              </Link>
            </li>
          </ul>
        </nav>

        {/* Actions (Cart) */}
        <div className="nav-actions">
          <button 
            onClick={() => setIsCartOpen(true)} 
            className="cart-icon-btn" 
            title="View Cart"
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit' }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="8" cy="21" r="1" />
              <circle cx="19" cy="21" r="1" />
              <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
            </svg>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
          
          <button onClick={() => setIsCartOpen(true)} className="btn btn-primary">
            Shop Now
          </button>
        </div>
      </div>
    </header>
  );
};