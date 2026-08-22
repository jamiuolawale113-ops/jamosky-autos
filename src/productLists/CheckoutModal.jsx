import { useState } from 'react';
import { formatPrice } from './products';

function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  onOrderSuccess
}) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    paymentMethod: 'card',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState('');

  if (!isOpen) return null;

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );
  const totalItems = cartItems.reduce(
    (sum, item) => sum + (item.quantity || 1),
    0
  );

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    
    setTimeout(() => {
      setIsProcessing(false);
      const generatedId = `JA-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrderId(generatedId);
      setOrderComplete(true);
      onOrderSuccess();
    }, 1200);
  };

  const handleModalClose = () => {
    setOrderComplete(false);
    setOrderId('');
    setIsProcessing(false);
    setFormData({
      name: '',
      email: '',
      address: '',
      city: '',
      paymentMethod: 'card',
      cardNumber: '',
      expiry: '',
      cvv: ''
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={handleModalClose}>
      <div
        className="modal-card"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <button
          className="modal-close-btn"
          onClick={handleModalClose}
          aria-label="Close modal"
        >
          ✕
        </button>

        {orderComplete ? (
          <div className="checkout-success">
            <div className="success-icon">✓</div>
            <h2>Order Confirmed!</h2>
            <p>Thanks for shopping with Jamosky's Autos.</p>
            <p className="order-id">Order ID: <strong>{orderId}</strong></p>
            <p className="success-note">
              A confirmation email will be sent shortly.
            </p>
            <button className="checkout-done-btn" onClick={handleModalClose}>
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="checkout-header">
              <h2>Checkout</h2>
              <p>{totalItems} item{totalItems !== 1 ? 's' : ''} in your order</p>
            </div>

            <div className="checkout-body">
              <div className="checkout-summary">
                <h3>Order Summary</h3>
                <ul className="checkout-items">
                  {cartItems.map((item) => {
                    const qty = item.quantity || 1;
                    return (
                      <li key={item.id} className="checkout-item">
                        <img src={item.image} alt={item.name} />
                        <div>
                          <p className="checkout-item-name">{item.name}</p>
                          <p className="checkout-item-meta">
                            Qty: {qty} · {formatPrice(item.price * qty)}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
                <div className="checkout-total">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>

              <form className="checkout-form" onSubmit={handleSubmit}>
                <h3>Shipping Details</h3>

                <label>
                  Full Name
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                  />
                </label>

                <label>
                  Email
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                  />
                </label>

                <label>
                  Address
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    placeholder="123 Main Street"
                  />
                </label>

                <label>
                  City
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    placeholder="Los Angeles"
                  />
                </label>

                <h3>Payment</h3>

                <label>
                  Payment Method
                  <select
                    name="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={handleChange}
                  >
                    <option value="card">Credit / Debit Card</option>
                    <option value="transfer">Bank Transfer</option>
                  </select>
                </label>

                {formData.paymentMethod === 'card' && (
                  <div className="card-fields">
                    <label>
                      Card Number
                      <input
                        type="text"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleChange}
                        required
                        placeholder="ACCT-000015"
                        maxLength="19"
                      />
                    </label>

                    <div className="card-row">
                      <label>
                        Expiry
                        <input
                          type="text"
                          name="expiry"
                          value={formData.expiry}
                          onChange={handleChange}
                          required
                          placeholder="MM/YY"
                          maxLength="5"
                        />
                      </label>

                      <label>
                        CVV
                        <input
                          type="text"
                          name="cvv"
                          value={formData.cvv}
                          onChange={handleChange}
                          required
                          placeholder="123"
                          maxLength="4"
                        />
                      </label>
                    </div>
                  </div>
                )}

                {formData.paymentMethod === 'transfer' && (
                  <p className="transfer-note">
                    You will receive bank details after placing your order.
                  </p>
                )}

                <button
                  type="submit"
                  className="place-order-btn"
                  disabled={isProcessing || cartItems.length === 0}
                >
                  {isProcessing ? 'Processing...' : `Place Order · ${formatPrice(total)}`}
                </button>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default CheckoutModal;
