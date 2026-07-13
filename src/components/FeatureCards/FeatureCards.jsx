import React from 'react';
import './FeatureCards.css';

const FeatureCards = () => {
  const features = [
    { id: 1, icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 4h12v8H4V4zm0 10h12v8H4v-8zm14-10h10v8H18V4zm0 10h10v8H18v-8z" fill="currentColor"/>
      </svg>
    ), title: 'FREE AND FAST DELIVERY', desc: 'Free delivery for all orders over $140' },
    { id: 2, icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 8a8 8 0 118 8l8 8v4h-4l-8-8a8 8 0 01-4-16zm0 4a4 4 0 100 8 4 4 0 000-8z" fill="currentColor"/>
      </svg>
    ), title: '24/7 CUSTOMER SERVICE', desc: 'Friendly 24/7 customer support' },
    { id: 3, icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 2L4 8v8c0 8 12 14 12 14s12-6 12-14V8L16 2zm0 10l-4 4 1 1 3-3 3 3 1-1-4-4z" fill="currentColor"/>
      </svg>
    ), title: 'MONEY BACK GUARANTEE', desc: 'We return money within 30 days' }
  ];

  return (
    <section className="feature-cards py-5">
      <div className="container">
        <div className="row justify-content-center">
          {features.map(feature => (
            <div key={feature.id} className="col-lg-4 col-md-6 text-center">
              <div className="icon-wrapper d-inline-flex align-items-center justify-content-center rounded-circle mb-3" style={{width:'80px', height:'80px', backgroundColor:'#C0C0C0'}}>
                <div className="rounded-circle d-flex align-items-center justify-content-center" style={{width:'64px', height:'64px', backgroundColor:'#000', color:'#fff'}}>
                  {feature.icon}
                </div>
              </div>
              <h6 className="fw-bold mb-2">{feature.title}</h6>
              <p className="text-muted small">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;
