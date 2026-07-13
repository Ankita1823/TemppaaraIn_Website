import React, { useState } from 'react';
import ProductImageUpload from '../ProductImageUpload/ProductImageUpload';
import './ProductAdmin.css';

const ProductAdmin = () => {
  const [productData, setProductData] = useState({
    name: '',
    price: '',
    oldPrice: '',
    description: '',
    image: null
  });

  const handleImageChange = (imageData) => {
    setProductData(prev => ({ ...prev, image: imageData }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProductData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Product submitted:', productData);
    alert('Product data logged to console!');
  };

  return (
    <div className="product-admin py-5">
      <div className="container">
        <h2 className="fw-bold mb-5">Add New Product</h2>
        <form onSubmit={handleSubmit} className="row g-4">
          <div className="col-lg-6">
            <div className="mb-4">
              <label htmlFor="productName" className="form-label fw-medium">Product Name</label>
              <input
                type="text"
                id="productName"
                name="name"
                className="form-control"
                value={productData.name}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="row g-3 mb-4">
              <div className="col-md-6">
                <label htmlFor="productPrice" className="form-label fw-medium">Price ($)</label>
                <input
                  type="number"
                  id="productPrice"
                  name="price"
                  className="form-control"
                  value={productData.price}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="col-md-6">
                <label htmlFor="productOldPrice" className="form-label fw-medium">Old Price ($)</label>
                <input
                  type="number"
                  id="productOldPrice"
                  name="oldPrice"
                  className="form-control"
                  value={productData.oldPrice}
                  onChange={handleInputChange}
                />
              </div>
            </div>
            <div className="mb-4">
              <label htmlFor="productDescription" className="form-label fw-medium">Description</label>
              <textarea
                id="productDescription"
                name="description"
                className="form-control"
                rows="4"
                value={productData.description}
                onChange={handleInputChange}
              ></textarea>
            </div>
          </div>
          <div className="col-lg-6">
            <label className="form-label fw-medium mb-3 d-block">Product Image</label>
            <ProductImageUpload onImageChange={handleImageChange} />
          </div>
          <div className="col-12">
            <button type="submit" className="btn btn-primary px-5 py-3">Add Product</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductAdmin;
