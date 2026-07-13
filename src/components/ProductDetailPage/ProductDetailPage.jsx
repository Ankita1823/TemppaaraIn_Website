import React, { useState } from 'react';
import './ProductDetailPage.css';

const ProductDetailPage = ({ product }) => {
  const [zoom, setZoom] = useState({ active: false, x: 0, y: 0 });
  const [quantity, setQuantity] = useState(1);

  const handleMouseEnter = () => {
    setZoom({ ...zoom, active: true });
  };

  const handleMouseLeave = () => {
    setZoom({ ...zoom, active: false });
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoom({ active: true, x, y });
  };

  return (
    <div className="product-detail-page py-5">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-6">
            <div 
              className="product-image-wrapper position-relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onMouseMove={handleMouseMove}
            >
              <img 
                src={product.image} 
                alt={product.alt || product.name} 
                className="img-fluid"
              />
              {zoom.active && (
                <div className="image-zoom-preview">
                  <img 
                    src={product.image} 
                    alt={product.alt || product.name}
                    style={{ transformOrigin: `${zoom.x}% ${zoom.y}%`, transform: 'scale(2)' }}
                  />
                </div>
              )}
            </div>
            <div className="thumbnail-images d-flex gap-3 mt-3">
              <div className="thumbnail active">
                <img src={product.image} alt={`${product.name} thumbnail`} />
              </div>
              <div className="thumbnail">
                <img src={product.image} alt={`${product.name} thumbnail`} />
              </div>
              <div className="thumbnail">
                <img src={product.image} alt={`${product.name} thumbnail`} />
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <h1 className="mb-3 fw-bold">{product.name}</h1>
            <div className="d-flex align-items-center gap-2 mb-3">
              <div className="stars d-flex">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill={i < product.rating ? "#FFAD33" : "none"} viewBox="0 0 24 24" stroke="#FFAD33">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                ))}
              </div>
              <span className="text-muted">({product.reviews} reviews)</span>
            </div>
            <div className="d-flex align-items-center gap-3 mb-4">
              <span className="text-primary fw-bold fs-2">${product.price}</span>
              {product.oldPrice && (
                <span className="text-muted text-decoration-line-through fs-5">${product.oldPrice}</span>
              )}
              {product.discount && (
                <span className="discount-badge">-{product.discount}%</span>
              )}
            </div>
            <p className="text-muted mb-4">{product.description}</p>
            <div className="d-flex gap-3 mb-4">
              <div className="quantity-selector d-flex border rounded">
                <button className="btn" onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                <div className="px-4 py-2">{quantity}</div>
                <button className="btn" onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
              <button className="btn btn-primary px-5">Add to Cart</button>
            </div>
            <div className="border-top pt-4">
              <div className="d-flex gap-3 align-items-center mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="21" r="1"></circle>
                  <circle cx="20" cy="21" r="1"></circle>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                <span>Free delivery on orders over $100</span>
              </div>
              <div className="d-flex gap-3 align-items-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 10h16"></path>
                  <path d="M4 6h16"></path>
                  <path d="M4 14h12"></path>
                  <path d="M4 18h12"></path>
                </svg>
                <span>Easy 30-day return policy</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
