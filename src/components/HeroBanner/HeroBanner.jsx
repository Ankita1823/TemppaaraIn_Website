
import React from 'react';
import './HeroBanner.css';
import SidebarCategories from '../SidebarCategories/SidebarCategories';

const HeroBanner = () => {
  return (
    <section className="hero-section py-3 py-md-4">
      <div className="container">
        <div className="row g-4">
          {/* Sidebar Categories - Only show on desktop */}
          <div className="col-lg-3 d-none d-lg-block border-end pe-4">
            <SidebarCategories />
          </div>
          
          <div className="col-lg-9">
            <div className="hero-banner bg-black text-white rounded p-3 p-md-5 d-flex flex-column flex-lg-row align-items-center position-relative overflow-hidden">
              <div className="banner-content mb-4 mb-lg-0 text-center text-lg-start z-2">
                <div className="d-flex align-items-center justify-content-center justify-content-lg-start gap-2 mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 17 17" fill="white">
                    <path d="M15.576 6.595c.158-.367.298-.757.413-1.156-.378-.17-.777-.3-1.192-.388a4.184 4.184 0 00-.892-.105c-1.55 0-2.854.824-3.604 2.086-.751 1.262-.917 2.917-.46 4.107.457 1.191 1.472 2.133 2.685 2.514.538.169 1.099.218 1.65.145.552-.073 1.084-.26 1.571-.554.487-.293.922-.68 1.278-1.145a4.417 4.417 0 00-1.253-1.713c-.42-.314-.91-.56-1.446-.723a4.62 4.62 0 01-1.071-1.018c-.413-.562-.678-1.22-.787-1.924-.108-.704-.062-1.425.135-2.106.265-.908.785-1.714 1.528-2.343.744-.629 1.661-1.055 2.622-1.238-.078.197-.15.397-.213.601a3.576 3.576 0 00-.072.615c0 1.463.814 2.783 2.176 3.495z"/>
                  </svg>
                  <span className="fs-5">iPhone 14 Series</span>
                </div>
                <h1 className="fw-bold mb-4">Up to 10%<br/>off Voucher</h1>
                <a href="/" className="text-white border-bottom border-white pb-1 text-decoration-none d-inline-flex align-items-center" aria-label="Shop now">
                  Shop Now 
                  <svg className="ms-2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </a>
              </div>
              <div className="banner-image flex-grow-1 text-center z-1">
                <picture>
                  <source srcSet="/assets/images/hero-iphone14.webp" type="image/webp" />
                  <img 
                    src="/assets/images/hero-iphone14.jpg" 
                    alt="iPhone 14 Series" 
                    className="img-fluid hero-iphone-image"
                    loading="eager"
                    decoding="async"
                  />
                </picture>
              </div>
            </div>
            <div className="d-flex justify-content-center gap-2 mt-4">
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot active"></div>
              <div className="dot"></div>
              <div className="dot"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
