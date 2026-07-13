import React from 'react';
import './FlashSales.css';
import Countdown from '../Countdown/Countdown';
import ProductCard from '../ProductCard/ProductCard';
import productData from '../../data/productData';

const FlashSales = () => {
  const products = productData.flashSales;

  return (
    <section className="flash-sales py-5">
      <div className="container">
        <div className="d-flex align-items-center gap-2 mb-2">
          <div className="red-line" style={{ width: '20px', height: '40px', backgroundColor: 'var(--primary-color)', borderRadius: '4px' }}></div>
          <span className="text-primary fw-bold">Today's</span>
        </div>
        <div className="d-flex justify-content-between align-items-end mb-5">
          <div>
            <h2 className="fw-bold mb-4">Flash Sales</h2>
            <Countdown />
          </div>
          <div className="d-flex gap-2">
            <button className="btn btn-light rounded-circle p-3"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg></button>
            <button className="btn btn-light rounded-circle p-3"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg></button>
          </div>
        </div>
        <div className="row g-4 mb-5">
          {products.map(product => (
            <div key={product.id} className="col-lg-2 col-md-4 col-sm-6">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
        <div className="text-center">
          <button className="btn btn-primary px-5 py-3">View All Products</button>
        </div>
        <hr className="my-5" />
      </div>
    </section>
  );
};

export default FlashSales;
