import React from 'react';
import './CategorySection.css';

const CategorySection = () => {
  const categories = [
    { id: 1, name: 'Phones', icon: (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="16" y="4" width="24" height="48" rx="4" stroke="currentColor" strokeWidth="3"/>
        <circle cx="28" cy="44" r="3" fill="currentColor"/>
      </svg>
    ) },
    { id: 2, name: 'Computers', icon: (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="8" width="40" height="28" rx="2" stroke="currentColor" strokeWidth="3"/>
        <rect x="16" y="40" width="24" height="4" fill="currentColor"/>
        <rect x="12" y="44" width="32" height="4" rx="2" fill="currentColor"/>
      </svg>
    ) },
    { id: 3, name: 'SmartWatch', icon: (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="18" y="8" width="20" height="40" rx="6" stroke="currentColor" strokeWidth="3"/>
        <rect x="20" y="12" width="16" height="32" rx="2" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ) },
    { id: 4, name: 'Camera', icon: (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="16" width="40" height="28" rx="4" stroke="currentColor" strokeWidth="3"/>
        <circle cx="28" cy="30" r="10" stroke="currentColor" strokeWidth="3"/>
        <rect x="36" y="20" width="6" height="6" rx="2" fill="currentColor"/>
        <path d="M16 16l4-8h16l4 8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ), active: true },
    { id: 5, name: 'HeadPhones', icon: (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 24a20 20 0 0140 0" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
        <rect x="4" y="24" width="10" height="16" rx="4" stroke="currentColor" strokeWidth="3"/>
        <rect x="42" y="24" width="10" height="16" rx="4" stroke="currentColor" strokeWidth="3"/>
      </svg>
    ) },
    { id: 6, name: 'Gaming', icon: (
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="16" width="40" height="24" rx="8" stroke="currentColor" strokeWidth="3"/>
        <circle cx="20" cy="28" r="4" fill="currentColor"/>
        <circle cx="36" cy="24" r="2" fill="currentColor"/>
        <circle cx="40" cy="28" r="2" fill="currentColor"/>
        <circle cx="32" cy="28" r="2" fill="currentColor"/>
        <rect x="26" y="34" width="4" height="4" rx="1" fill="currentColor"/>
      </svg>
    ) }
  ];

  return (
    <section className="category-section py-5">
      <div className="container">
        <div className="d-flex align-items-center gap-2 mb-2">
          <div className="red-line" style={{ width: '20px', height: '40px', backgroundColor: 'var(--primary-color)', borderRadius: '4px' }}></div>
          <span className="text-primary fw-bold">Categories</span>
        </div>
        <div className="d-flex justify-content-between align-items-end mb-5">
          <h2 className="fw-bold">Browse By Category</h2>
          <div className="d-flex gap-2">
            <button className="btn btn-light rounded-circle p-3"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg></button>
            <button className="btn btn-light rounded-circle p-3"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg></button>
          </div>
        </div>
        <div className="row g-4">
          {categories.map(cat => (
            <div key={cat.id} className="col-lg-2 col-md-4 col-sm-6">
              <div className={`category-card text-center p-4 border rounded ${cat.active ? 'bg-primary text-white border-primary' : 'bg-white'}`}>
                <div className="icon mb-2 d-inline-block">{cat.icon}</div>
                <h6 className={cat.active ? 'text-white' : ''}>{cat.name}</h6>
              </div>
            </div>
          ))}
        </div>
        <hr className="my-5" />
      </div>
    </section>
  );
};

export default CategorySection;
