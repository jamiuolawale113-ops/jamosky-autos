import cartIcon from '../assets/cart.png';
import { useState } from 'react';

function Navbar({ searchTerm, setSearchTerm, cartCount, onOpenCart }) {
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  return (
    <header className="navbar">
      <div className="navbar-left">
        <h1 className="logo-text">Jamosky's <span>Autos</span></h1>
      </div>

      <div className={`navbar-center ${mobileSearchOpen ? 'mobile-search-open' : ''}`}>
        <div className="search-box">
          <input
            type="text"
            placeholder="Search cars by name or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          {searchTerm && (
            <button className="clear-search-btn" onClick={() => setSearchTerm('')}>
              ✕
            </button>
          )}
        </div>
      </div>

      <div className="navbar-right">
        <button className="garage-btn" onClick={onOpenCart}>
          <img src={cartIcon} alt="Garage Cart" className="garage-icon" />
          <span className="garage-text">Garage</span>
          {cartCount > 0 && (
            <span className="garage-badge">{cartCount}</span>
          )}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
