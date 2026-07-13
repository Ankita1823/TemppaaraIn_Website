import React, { useState } from 'react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);

  return (
    <div className="product-card position-relative">
      <div className="product-image position-relative">
        {product.discount && <span className="discount-badge position-absolute top-2 start-2">-{product.discount}%</span>}
        {product.isNew && <span className="new-badge position-absolute top-2 start-2">New</span>}
        <div className="product-actions position-absolute top-2 end-2 d-flex flex-column gap-2">
          <button className="btn btn-light rounded-circle p-2" onClick={() => setIsWishlisted(!isWishlisted)} aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill={isWishlisted ? "var(--primary-color)" : "none"} viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
          </button>
          <button className="btn btn-light rounded-circle p-2" aria-label="Quick view product">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
          </button>
        </div>
        <div className="product-image-container">
          <picture>
            {product.imageWebp && <source srcSet={product.imageWebp} type="image/webp" />}
            <img 
              src={product.image} 
              alt={product.alt || product.name} 
              className="img-fluid bg-light-gray p-4" 
              loading="lazy" 
              decoding="async"
            />
          </picture>
        </div>
        <div className="add-to-cart position-absolute bottom-0 w-100">
          <button className="btn btn-dark w-100 rounded-0">Add To Cart</button>
        </div>
      </div>
      <div className="product-info py-3">
        <h6 className="fw-medium">{product.name}</h6>
        <div className="d-flex gap-2">
          <span className="text-primary fw-bold">${product.price}</span>
          {product.oldPrice && <span className="text-muted text-decoration-line-through">${product.oldPrice}</span>}
        </div>
        <div className="d-flex align-items-center gap-1 mt-1">
          <div className="stars" aria-label={`Rating: ${product.rating} out of 5 stars`}>
            {[...Array(5)].map((_, i) => (
              <svg key={i} xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill={i < product.rating ? "#FFAD33" : "none"} viewBox="0 0 24 24" stroke="#FFAD33" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>
            ))}
          </div>
          <span className="text-muted small">({product.reviews})</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
