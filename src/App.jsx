import { useState, useEffect } from 'react';
import products from './productLists/products';
import Cards from './productLists/Cards';
import Cart from './productLists/Cart';
import CheckoutModal from './productLists/CheckoutModal';
import Navbar from './productLists/Navbar';
import './App.css';

function App() {
  
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem('jamosky_cart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

 
  const [searchTerm, setSearchTerm] = useState('');

  
  const [selectedCategory, setSelectedCategory] = useState('All');

  
  useEffect(() => {
    localStorage.setItem('jamosky_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  
  const categories = ['All', 'SUV', 'Muscle Car', 'Sedan', 'Luxury'];


  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });


  const cartCount = cartItems.reduce((total, item) => {
    return total + (item.quantity || 1);
  }, 0);

  
  const addToCart = (product) => {
    const existingIndex = cartItems.findIndex((item) => item.id === product.id);

    if (existingIndex !== -1) {
      
      const updatedCart = [...cartItems];
      updatedCart[existingIndex].quantity = (updatedCart[existingIndex].quantity || 1) + 1;
      setCartItems(updatedCart);
    } else {
      
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  
  const updateQuantity = (id, change) => {
    const updatedCart = cartItems
      .map((item) => {
        if (item.id === id) {
          const newQty = (item.quantity || 1) + change;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      })
      .filter((item) => item !== null);

    setCartItems(updatedCart);
  };


  const removeFromCart = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedCart);
  };

  
  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <div className="app-container">
      
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      
      <main className="main-content">
        
        <section className="hero">
          <h2>Find Your Next Dream Car</h2>
          <p>Browse our handpicked inventory of performance and luxury vehicles.</p>
        </section>

        
        <section className="category-filter">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </section>

        
        {filteredProducts.length === 0 ? (
          <div className="no-results">
            <p>No vehicles found matching "{searchTerm}".</p>
            <button onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}>
              Reset Filters
            </button>
          </div>
        ) : (
          <section className="product-grid">
            {filteredProducts.map((product) => (
              <Cards
                key={product.id}
                product={product}
                addToCart={addToCart}
              />
            ))}
          </section>
        )}
      </main>

    
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
        clearCart={clearCart}
        onCheckout={() => setIsCheckoutOpen(true)}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onOrderSuccess={clearCart}
      />

      
      <footer className="footer">
        <p>© {new Date().getFullYear()} Jamosky's Autos.</p>
      </footer>
    </div>
  );
}

export default App;
