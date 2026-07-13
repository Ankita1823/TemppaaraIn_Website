import React, { useState } from 'react';
import SearchBar from '../SearchBar/SearchBar';
import './Navbar.css';

const NavbarComponent = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="border-bottom sticky-top bg-white z-1000">
      <div className="container py-3 py-md-4">
        <div className="d-flex align-items-center justify-content-between">
          <h3 className="fw-bold mb-0">Eco-Mart</h3>
          
          {/* Desktop Nav */}
          <nav className="d-none d-md-flex align-items-center gap-5">
            <a href="/" className="text-dark text-decoration-none fw-medium border-bottom border-dark pb-1">Home</a>
            <a href="/contact" className="text-dark text-decoration-none fw-medium">Contact</a>
            <a href="/about" className="text-dark text-decoration-none fw-medium">About</a>
            <a href="/signup" className="text-dark text-decoration-none fw-medium">Sign Up</a>
          </nav>
          
          <div className="d-flex align-items-center gap-3">
            <div className="d-none d-md-block">
              <SearchBar />
            </div>
            <div className="d-flex align-items-center gap-3">
              <a href="/wishlist" className="text-dark" aria-label="Wishlist">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </a>
              <a href="/cart" className="text-dark" aria-label="Cart">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </a>
              {/* Mobile Hamburger */}
              <button 
                className="d-md-none btn btn-light p-2"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle menu"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="d-md-none mt-3 pb-3">
            <div className="mb-3">
              <SearchBar />
            </div>
            <nav className="d-flex flex-column gap-3">
              <a href="/" className="text-dark text-decoration-none fw-medium">Home</a>
              <a href="/contact" className="text-dark text-decoration-none fw-medium">Contact</a>
              <a href="/about" className="text-dark text-decoration-none fw-medium">About</a>
              <a href="/signup" className="text-dark text-decoration-none fw-medium">Sign Up</a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default NavbarComponent;
