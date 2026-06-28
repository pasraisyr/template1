import { Link } from 'react-router-dom';
import { productsData } from '../data/products';
import { useCart } from '../context/CartContext';

export const Products = () => {
  const { addToCart } = useCart();
  // Show first 3 products as "featured"
  const featuredProducts = productsData.slice(0, 3);

  return (
    <section className="section container">
      <h2 className="section-title">Featured Creations</h2>
      <p className="section-subtitle">Take a glance at our customer-favorite accessories designed for modern minimalist spaces.</p>
      
      <div className="products-grid">
        {featuredProducts.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-img-wrapper">
              {product.isNew && <span className="product-tag">New</span>}
              <img src={product.image} alt={product.name} className="product-img" />
            </div>
            <div className="product-info">
              <span className="product-category">{product.category}</span>
              <h3 className="product-name">{product.name}</h3>
              <div className="product-rating">
                {/* Render Stars */}
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
                <span className="product-rating-count">({product.reviewsCount})</span>
              </div>
              <div className="product-footer">
                <span className="product-price">${product.price.toFixed(2)}</span>
                <button 
                  className="btn-add-cart" 
                  onClick={() => addToCart(product)}
                  title="Add to Cart"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div style={{ textAlign: 'center', marginTop: '48px' }}>
        <Link to="/products" className="btn btn-outline">
          View All Products
        </Link>
      </div>
    </section>
  );
};
