import React from 'react';
import Countdown from '../Countdown/Countdown';
import './PromoBanner.css';

const PromoBanner = () => {
  return (
    <section className="promo-banner py-4 py-md-5">
      <div className="container">
        <div className="promo-content bg-black text-white rounded d-flex flex-column flex-lg-row align-items-center p-4 p-md-5">
          <div className="banner-content mb-4 mb-lg-0">
            <span className="text-success fw-bold mb-3 d-block">Categories</span>
            <h1 className="fw-bold mb-4">Enhance Your<br/>Music Experience</h1>
            <Countdown />
            <button className="btn btn-success px-4 px-md-5 py-2 py-md-3 mt-4">Buy Now!</button>
          </div>
          <div className="banner-image flex-grow-1 text-center">
            <div style={{
              backgroundImage: `url(${encodeURI(`data:image/svg+xml;charset=utf-8,<svg width="500" height="350" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#000"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="28" fill="#fff">Premium Speakers</text></svg>`)})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              height: '250px',
              width: '100%',
              borderRadius: '8px'
            }}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
