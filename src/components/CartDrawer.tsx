import { useState } from 'react';
import { useCart } from '../context/CartContext';

export const CartDrawer = () => {
  const {
    cart: cartItems,
    isCartOpen: isOpen,
    setIsCartOpen,
    updateQuantity: onUpdateQuantity,
    removeFromCart: onRemoveItem
  } = useCart();

  const onClose = () => setIsCartOpen(false);

  // Simpan maklumat pengguna
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    notes: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Kira jumlah harga barangan
  const totalPrice = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  // Fungsi memformat mesej dan redirect ke WhatsApp
  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();

    if (cartItems.length === 0) return;

    // Sediakan nombor telefon WhatsApp kedai (Gantikan dengan nombor kedai sebenar anda)
    // Sila gunakan kod antarabangsa tanpa simbol '+' (contoh: 60123456789)
    const storePhoneNumber = '60123456789';

    // Bina teks mesej yang kemas
    let message = `*PESANAN BARU DARI LUMINA STORE* 🛍️\n`;
    message += `==============================\n\n`;
    message += `👤 *Maklumat Pelanggan:*\n`;
    message += `• Nama: ${formData.name}\n`;
    message += `• Telefon: ${formData.phone}\n`;
    message += `• Alamat Penghantaran:\n${formData.address}\n\n`;
    
    if (formData.notes.trim()) {
      message += `📝 *Nota Tambahan:* ${formData.notes}\n\n`;
    }

    message += `🛒 *Senarai Produk:*\n`;
    cartItems.forEach((item, index) => {
      const subtotal = (item.product.price * item.quantity).toFixed(2);
      message += `${index + 1}. *${item.product.name}* (x${item.quantity}) - $${subtotal}\n`;
    });
    
    message += `\n==============================\n`;
    message += `💰 *Jumlah Bayaran:* $${totalPrice.toFixed(2)}\n`;
    message += `==============================\n\n`;
    message += `Terima kasih! Sila proses pesanan saya. 🙏`;

    // Encode teks mesej supaya sesuai untuk format URL
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${storePhoneNumber}?text=${encodedMessage}`;

    // Buka pautan WhatsApp di tab baharu
    window.open(whatsappUrl, '_blank');
  };

  if (!isOpen) return null;

  return (
    <div className="cart-drawer-overlay" onClick={onClose}>
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        
        {/* Kepala Drawer */}
        <div className="cart-drawer-header">
          <h3>Shopping Cart ({cartItems.length})</h3>
          <button className="cart-close-btn" onClick={onClose}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        {/* Senarai Barang */}
        <div className="cart-drawer-body">
          {cartItems.length === 0 ? (
            <div className="cart-empty-state">
              <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
              <p>Your cart is empty</p>
              <button className="btn btn-primary" style={{ marginTop: '16px' }} onClick={onClose}>
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              {/* Senarai Item */}
              <div className="cart-items-list">
                {cartItems.map((item) => (
                  <div key={item.product.id} className="cart-item">
                    <img src={item.product.image} alt={item.product.name} className="cart-item-img" />
                    <div className="cart-item-details">
                      <h4 className="cart-item-name">{item.product.name}</h4>
                      <p className="cart-item-price">${item.product.price.toFixed(2)}</p>
                      
                      {/* Pelaras Kuantiti */}
                      <div className="cart-item-quantity-controls">
                        <button 
                          className="quantity-btn"
                          type="button"
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                        >
                          -
                        </button>
                        <span className="quantity-val">{item.quantity}</span>
                        <button 
                          className="quantity-btn"
                          type="button"
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                    {/* Butang Padam */}
                    <button 
                      className="cart-item-remove-btn" 
                      type="button"
                      onClick={() => onRemoveItem(item.product.id)}
                      title="Remove Item"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
                    </button>
                  </div>
                ))}
              </div>

              {/* Borang Checkout & Ringkasan Harga */}
              <form onSubmit={handleCheckout} className="cart-checkout-form">
                <h3 className="form-section-title">Delivery Details</h3>
                
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number (e.g. 0123456789)"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="address">Delivery Address</label>
                  <textarea
                    id="address"
                    name="address"
                    rows={3}
                    required
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Enter your full delivery address"
                  ></textarea>
                </div>

                <div className="form-group">
                  <label htmlFor="notes">Notes (Optional)</label>
                  <input
                    type="text"
                    id="notes"
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    placeholder="E.g. Wrap as gift, call before delivery"
                  />
                </div>

                <div className="cart-summary">
                  <div className="summary-row">
                    <span>Subtotal</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="summary-row">
                    <span>Shipping</span>
                    <span className="shipping-free">FREE</span>
                  </div>
                  <div className="summary-row total-row">
                    <span>Total Amount</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                </div>

                <button type="submit" className="btn btn-whatsapp-checkout">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16" style={{ marginRight: '8px' }}>
                    <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.907h.004c4.368 0 7.926-3.558 7.93-7.93a7.897 7.897 0 0 0-2.327-5.597.712.712 0 0 0-.004-.002zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.69-4.98c-.202-.101-1.202-.594-1.392-.658-.189-.069-.327-.103-.464.1-.137.202-.53.659-.65 0-.12-.137-.243-.205-.446-.307-.2-.102-.793-.29-1.503-.924-.553-.493-.925-1.102-.925-1.102 0-.203.203-.312.304-.413.091-.09.2-.232.3-.348.1-.116.133-.194.2-.325.066-.13.033-.243-.016-.343-.049-.1-.464-1.118-.636-1.533-.167-.4-.35-.344-.48-.35-.124-.006-.266-.006-.408-.006a.716.716 0 0 0-.52.243C5.6 4.3 5.093 4.792 5.093 5.792c0 1.002.729 1.97 1.398 2.8 1.11 1.27 2.106 1.102 2.502.8l1.32-.823c.192-.12.4-.24.577-.24.2 0 .368.12.533.272l1.636 1.587c.18.175.27.36.27.545 0 .185-.09.37-.27.546-.318.312-.734.502-1.155.513-.42.01-.84-.137-1.25-.436-.452-.33-.8-.745-1.093-1.22-.384-.627-.723-1.285-1.025-1.968-.02-.047-.04-.094-.06-.142-.2-.486-.382-.987-.54-1.5-.12-.39-.18-.8-.18-1.2 0-.5.1-.9.2-1.3l.026-.082c.16-.507.41-1 .73-1.42.34-.45.74-.83 1.2-1.11.49-.3.99-.54 1.52-.72a5.7 5.7 0 0 1 1.83-.3c.48 0 .95.04 1.41.13.43.08.84.22 1.22.42.39.2.73.47 1.02.8.29.33.52.71.68 1.12.16.4.24.84.24 1.28 0 .44-.08.88-.24 1.29z"/>
                  </svg>
                  Checkout ke WhatsApp
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
