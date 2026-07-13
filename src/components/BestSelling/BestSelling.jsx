import React from 'react';
import ProductCard from '../ProductCard/ProductCard';
import './BestSelling.css';
import { productData } from '../../data/productData';

const BestSelling = () => {
  const products = productData.bestSelling;

  return (
    <section className="best-selling py-4 py-md-5">
      <div className="container">
        <div className="d-flex align-items-center gap-2 mb-2">
          <div className="red-line" style={{ width: '16px', height: '32px', backgroundColor: 'var(--primary-color)', borderRadius: '4px' }}></div>
          <span className="text-primary fw-bold">This Month</span>
        </div>
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-end mb-4 mb-md-5 gap-3">
          <h2 className="fw-bold mb-0">Best Selling Products</h2>
          <button className="btn btn-primary px-4 px-md-5 py-2 py-md-3">View All</button>
        </div>
        <div className="row g-3 g-md-4">
          {products.map(product => (
            <div key={product.id} className="col-6 col-md-6 col-lg-3">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSelling;
