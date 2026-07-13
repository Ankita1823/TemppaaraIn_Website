import React from 'react';
import './NewArrival.css';

const NewArrival = () => {
  return (
    <section className="new-arrival py-4 py-md-5">
      <div className="container">
        <div className="d-flex align-items-center gap-2 mb-2">
          <div className="red-line" style={{ width: '16px', height: '32px', backgroundColor: 'var(--primary-color)', borderRadius: '4px' }}></div>
          <span className="text-primary fw-bold">Featured</span>
        </div>
        <h2 className="fw-bold mb-4 mb-md-5">New Arrival</h2>
        <div className="row g-4">
          <div className="col-lg-6">
            <div className="ps5-card text-white rounded d-flex flex-column justify-content-end p-4 overflow-hidden position-relative">
              <picture>
                <source srcSet="/assets/images/playstation5.webp" type="image/webp" />
                <img 
                  src="/assets/images/playstation5.jpg" 
                  alt="PlayStation 5 console - black and white version" 
                  title="Shop PlayStation 5" 
                  className="new-arrival-image"
                  width="1200" 
                  height="1200" 
                  loading="lazy" 
                  decoding="async"
                />
              </picture>
              <div className="new-arrival-overlay"></div>
              <div className="new-arrival-content">
                <h3 className="fw-bold mb-1">PlayStation 5</h3>
                <p className="mb-3 small opacity-75">Black and white version of the PS5 coming out on sale.</p>
                <a href="/shop" className="text-white text-decoration-none pb-1 border-bottom border-white w-fit">Shop Now</a>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="row g-4">
              <div className="col-12">
                <div className="women-card text-white rounded d-flex justify-content-start align-items-end p-4 overflow-hidden position-relative">
                  <picture>
                    <source srcSet="/assets/images/women-collections.webp" type="image/webp" />
                    <img 
                      src="/assets/images/women-collections.jpg" 
                      alt="Women's fashion clothing collection" 
                      title="Shop Women's Collections" 
                      className="new-arrival-image"
                      width="1200" 
                      height="1200" 
                      loading="lazy" 
                      decoding="async"
                    />
                  </picture>
                  <div className="new-arrival-overlay"></div>
                  <div className="new-arrival-content">
                    <h4 className="fw-bold mb-1">Women's Collections</h4>
                    <p className="mb-2 small opacity-75">Featured woman collections that give you another vibe.</p>
                    <a href="/" className="text-white text-decoration-none pb-1 border-bottom border-white w-fit">Shop Now</a>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="speakers-card rounded d-flex flex-column justify-content-end p-4 overflow-hidden position-relative">
                  <picture>
                    <source srcSet="/assets/images/speakers.webp" type="image/webp" />
                    <img 
                      src="/assets/images/speakers.jpg" 
                      alt="Amazon wireless speakers" 
                      title="Shop Wireless Speakers" 
                      className="new-arrival-image"
                      width="1200" 
                      height="1200" 
                      loading="lazy" 
                      decoding="async"
                    />
                  </picture>
                  <div className="new-arrival-overlay"></div>
                  <div className="new-arrival-content">
                    <h6 className="fw-bold mb-1">Speakers</h6>
                    <p className="mb-2 small opacity-75">Amazon wireless speakers</p>
                    <a href="/shop/speakers" className="text-dark text-decoration-none pb-1 border-bottom border-dark w-fit">Shop Now</a>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="perfume-card rounded d-flex flex-column justify-content-end p-4 overflow-hidden position-relative">
                  <picture>
                    <source srcSet="/assets/images/perfume.webp" type="image/webp" />
                    <img 
                      src="/assets/images/perfume.jpg" 
                      alt="GUCCI INTENSE OUD EDP perfume bottle" 
                      title="Shop GUCCI Perfume" 
                      className="new-arrival-image"
                      width="1200" 
                      height="1200" 
                      loading="lazy" 
                      decoding="async"
                    />
                  </picture>
                  <div className="new-arrival-overlay"></div>
                  <div className="new-arrival-content">
                    <h6 className="fw-bold mb-1">Perfume</h6>
                    <p className="mb-2 small opacity-75">GUCCI INTENSE OUD EDP</p>
                    <a href="/shop/perfume" className="text-dark text-decoration-none pb-1 border-bottom border-dark w-fit">Shop Now</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewArrival;
