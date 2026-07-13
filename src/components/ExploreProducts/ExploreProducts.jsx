import React from 'react';
import ProductCard from '../ProductCard/ProductCard';
import './ExploreProducts.css';
import { productData } from '../../data/productData';

const ExploreProducts = () => {
  const products = [...productData.flashSales, ...productData.bestSelling, ...productData.exploreProducts];
  // Remove duplicates by id
  const uniqueProducts = Array.from(new Map(products.map(p => [p.id, p])).values());

  return (
    <section className="explore-products py-4 py-md-5">
      <div className="container">
        <div className="d-flex align-items-center gap-2 mb-2">
          <div className="red-line" style={{ width: '16px', height: '32px', backgroundColor: 'var(--primary-color)', borderRadius: '4px' }}></div>
          <span className="text-primary fw-bold">Our Products</span>
        </div>
        <h2 className="fw-bold mb-4 mb-md-5">Explore Our Products</h2>
        <div className="row g-3 g-md-4">
          {[...uniqueProducts].map(product => (
            <div key={product.id} className="col-6 col-md-6 col-lg-3">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
        <div className="text-center mt-4 mt-md-5">
          <button className="btn btn-primary px-4 px-md-5 py-2 py-md-3">View All Products</button>
        </div>
        <hr className="my-4 my-md-5" />
      </div>
    </section>
  );
};

export default ExploreProducts;
