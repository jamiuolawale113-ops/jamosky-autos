import { formatPrice } from './products';

function Cart({
  isOpen,
  onClose,
  cartItems,
  updateQuantity,
  removeFromCart,
  clearCart
}) {
  if (!isOpen) return null;

  
  const totalPrice = cartItems.reduce((total, item) => {
    return total + item.price * (item.quantity || 1);
  }, 0);

  
  const totalCount = cartItems.reduce((count, item) => {
    return count + (item.quantity || 1);
  }, 0);

  const handleCheckout = () => {
    alert(`Thank you for your order! Total amount: ${formatPrice(totalPrice)}`);
    clearCart();
    onClose();
  };

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-sidebar" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>My Garage ({totalCount})</h2>
          <button className="close-cart-btn" onClick={onClose}>-</button>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <p>Your garage is currently empty.</p>
            <button className="shop-btn" onClick={onClose}>Browse Vehicles</button>
          </div>
        ) : (
          <>
            <div className="cart-items-list">
              {cartItems.map((item) => {
                const qty = item.quantity || 1;
                return (
                  <div className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.name} className="cart-item-image" />
                    
                    <div className="cart-item-info">
                      <h4>{item.name}</h4>
                      <p className="cart-item-price">{formatPrice(item.price)}</p>

                      <div className="cart-item-controls">
                        <div className="quantity-controls">
                          <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                          <span>{qty}</span>
                          <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                        </div>

                        <button 
                          className="remove-btn" 
                          onClick={() => removeFromCart(item.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="cart-footer">
              <div className="total-row">
                <span>Total:</span>
                <span className="total-amount">{formatPrice(totalPrice)}</span>
              </div>

              <button className="checkout-btn" onClick={handleCheckout}>
                Proceed to Checkout
              </button>

              <button className="clear-btn" onClick={clearCart}>
                Clear Garage
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;
