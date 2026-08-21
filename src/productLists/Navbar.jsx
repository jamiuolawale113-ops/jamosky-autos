import cartIcon from '../assets/cart.png';
import { useState } from 'react';
import {FiSearch, FiX} from 'react-icons/fi';

function Navbar({ searchTerm, setSearchTerm, cartCount, onOpenCart }) {
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  return (
    <header className="navbar">
      <div className={`navbar-left ${mobileSearchOpen ? 'mobile-search-open' : ''}`}>
        <h1 className="logo-text">Jamosky's <span>Autos</span></h1>
      </div>

      <div className={`navbar-center ${mobileSearchOpen ? 'mobile-search-open' : ''}`}>
        {!mobileSearchOpen && (
          <button 
            className='mobile-search-icon-btn'
            onClick={() => setMobileSearchOpen(true)}
            aria-label="Open Search"
          >
            <FiSearch size={20} />
          </button>
        )}


        <div className={`search-box ${mobileSearchOpen ? 'mobile-search-open' : ''}`}>
          <input
            type="text"
            placeholder="Search cars by name or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
            autoFocus={mobileSearchOpen}
          />
          {searchTerm && (
            <button 
              className="clear-search-btn"
              onClick={() => setSearchTerm('')}
              onMouseDown={(e) => e.preventDefault()}
            >
              <FiX size={16} />
            </button>
          )}
          {mobileSearchOpen && (
            <button 
              className="close-search-btn"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => setMobileSearchOpen(false)}
              aria-label='Close search'
            >
              <FiX size={18} />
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
