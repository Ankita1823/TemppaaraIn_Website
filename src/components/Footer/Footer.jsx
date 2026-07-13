import React, { useState } from 'react';
import './Footer.css';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscriptionStatus, setSubscriptionStatus] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscriptionStatus('✅ Subscription successful!');
      setEmail('');
      setTimeout(() => setSubscriptionStatus(''), 3000);
    }
  };

  return (
    <footer className="footer" role="contentinfo" aria-label="Footer">
      <div className="container">
        <div className="row gy-5">
          <div className="col-lg-3 col-md-6">
            <h4 className="fw-bold mb-3">Eco-Mart</h4>
            <h5 className="mb-3">Subscribe</h5>
            <p className="text-muted mb-3">Get 10% off your first order</p>
            <form onSubmit={handleSubscribe} className="subscribe-form d-flex border rounded overflow-hidden mb-2" aria-label="Newsletter subscription">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="form-control bg-transparent border-0 text-white px-3 py-2"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Email address for subscription"
                required
              />
              <button type="submit" className="btn text-white px-4" aria-label="Subscribe to newsletter">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </form>
            {subscriptionStatus && (
              <p className="text-success small mb-0" role="status" aria-live="polite">
                {subscriptionStatus}
              </p>
            )}
          </div>
          <div className="col-lg-2 col-md-6">
            <h6 className="fw-bold mb-3">Support</h6>
            <p className="text-muted mb-2">111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.</p>
            <p className="text-muted mb-2">
              <a href="mailto:exclusive@gmail.com" className="text-muted text-decoration-none footer-link">
                exclusive@gmail.com
              </a>
            </p>
            <p className="text-muted mb-0">
              <a href="tel:+88015888889999" className="text-muted text-decoration-none footer-link">
                +88015-88888-9999
              </a>
            </p>
          </div>
          <div className="col-lg-2 col-md-6">
            <h6 className="fw-bold mb-3">Account</h6>
            <ul className="list-unstyled text-muted">
              <li className="mb-2"><a href="/account" className="text-muted text-decoration-none footer-link">My Account</a></li>
              <li className="mb-2"><a href="/login" className="text-muted text-decoration-none footer-link">Login / Register</a></li>
              <li className="mb-2"><a href="/cart" className="text-muted text-decoration-none footer-link">Cart</a></li>
              <li className="mb-2"><a href="/wishlist" className="text-muted text-decoration-none footer-link">Wishlist</a></li>
              <li className="mb-2"><a href="/shop" className="text-muted text-decoration-none footer-link">Shop</a></li>
            </ul>
          </div>
          <div className="col-lg-2 col-md-6">
            <h6 className="fw-bold mb-3">Quick Link</h6>
            <ul className="list-unstyled text-muted">
              <li className="mb-2"><a href="/privacy-policy" className="text-muted text-decoration-none footer-link">Privacy Policy</a></li>
              <li className="mb-2"><a href="/terms" className="text-muted text-decoration-none footer-link">Terms Of Use</a></li>
              <li className="mb-2"><a href="/faq" className="text-muted text-decoration-none footer-link">FAQ</a></li>
              <li className="mb-2"><a href="/contact" className="text-muted text-decoration-none footer-link">Contact</a></li>
            </ul>
          </div>
          <div className="col-lg-3 col-md-12">
            <h6 className="fw-bold mb-3">Download App</h6>
            <p className="text-muted small mb-3">Save $3 with App New User Only</p>
            <div className="d-flex gap-3 align-items-center mb-4">
              <div className="qr-code" aria-hidden="true">
                <svg width="84" height="84" viewBox="0 0 84 84" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="84" height="84" rx="4" fill="white" />
                  <rect x="8" y="8" width="26" height="26" rx="2" fill="black" />
                  <rect x="13" y="13" width="16" height="16" rx="1" fill="white" />
                  <rect x="18" y="18" width="6" height="6" fill="black" />
                  <rect x="50" y="8" width="26" height="26" rx="2" fill="black" />
                  <rect x="55" y="13" width="16" height="16" rx="1" fill="white" />
                  <rect x="60" y="18" width="6" height="6" fill="black" />
                  <rect x="8" y="50" width="26" height="26" rx="2" fill="black" />
                  <rect x="13" y="55" width="16" height="16" rx="1" fill="white" />
                  <rect x="18" y="60" width="6" height="6" fill="black" />
                  <rect x="34" y="34" width="8" height="8" fill="black" />
                  <rect x="34" y="50" width="8" height="8" fill="black" />
                  <rect x="50" y="34" width="8" height="8" fill="black" />
                  <rect x="42" y="42" width="8" height="8" fill="black" />
                  <rect x="58" y="50" width="8" height="8" fill="black" />
                  <rect x="42" y="58" width="8" height="8" fill="black" />
                  <rect x="50" y="58" width="8" height="8" fill="black" />
                  <rect x="34" y="42" width="8" height="8" fill="black" />
                  <rect x="58" y="42" width="8" height="8" fill="black" />
                  <rect x="34" y="58" width="8" height="8" fill="black" />
                </svg>
              </div>
              <div className="d-flex flex-column gap-2">
                <a href="/" className="text-decoration-none" aria-label="Download on Google Play">
                  <div className="google-play-btn d-flex align-items-center justify-content-center">
                    <div className="d-flex align-items-center gap-2">
                      <svg width="18" height="18" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <path d="M325.3 234.3L104.6 29.14C96.49 21.57 83.75 18.04 71.42 20.08L6.941 30.83C2.088 31.66-1.167 36.06 .0879 40.87C.3622 41.89 .9686 42.82 1.825 43.52L224 256L1.825 468.5C.9686 469.2 .3622 470.1 .0879 471.1C-1.167 475.9 2.088 480.3 6.941 481.2L71.42 491.9C83.75 493.1 96.49 490.4 104.6 482.9L325.3 277.7C331.1 272.3 331.1 263.7 325.3 258.3L325.3 234.3zM143.1 392.7L70.4 416.2L203.3 283.4L143.1 392.7zM143.1 119.3L203.3 228.6L70.4 95.8L143.1 119.3zM347.3 256L427.1 216.1C459.1 200.1 459.1 151.9 427.1 135.9L370.1 107.4L285.9 191.5L347.3 256zM285.9 320.5L370.1 404.6L427.1 376.1C459.1 360.1 459.1 311.9 427.1 295.9L347.3 256L285.9 320.5z"/>
                      </svg>
                      <div>
                        <small style={{fontSize:'9px', lineHeight:'1'}} className="text-dark d-block">GET IT ON</small>
                        <small style={{fontSize:'14px', fontWeight:'bold', lineHeight:'1', display:'block'}} className="text-dark">Google Play</small>
                      </div>
                    </div>
                  </div>
                </a>
                <a href="/" className="text-decoration-none" aria-label="Download on App Store">
                  <div className="app-store-btn d-flex align-items-center justify-content-center">
                    <div className="d-flex align-items-center gap-2">
                      <svg width="18" height="18" viewBox="0 0 384 512" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <path d="M318.7 268.7c-.2-36.7 31.7-54.5 32-54.8C310.4 230.5 270.1 204 240.7 204c-30.7 0-51.1 19.7-64.1 38.1-20.4-33.2-44.8-38.1-75.6-38.1-42.6 0-81.8 34.2-99.2 75.2-38.9 84.2-16.6 176.1 22 240.7 19.3 32.5 46.5 75.4 84.8 74.8 37.2-.7 52.3-24.8 99.3-24.8 46.8 0 61.1 24.8 97.9 23.8 38.5-.9 64.2-40.7 83.2-73.4-26.5-15.6-49.9-46.5-50.3-93.8zM270.1 100.8c16.6-20.3 27.8-48.6 24.7-76.8-23.9.9-52.7 16.2-69.6 36.4-15.7 18.7-28.3 48.6-24.9 75.4 27.1 2.1 53.4-14.2 69.8-35z"/>
                      </svg>
                      <div>
                        <small style={{fontSize:'9px', lineHeight:'1'}} className="text-dark d-block">Download on the</small>
                        <small style={{fontSize:'14px', fontWeight:'bold', lineHeight:'1', display:'block'}} className="text-dark">App Store</small>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            </div>
            <div className="d-flex gap-3 social-links" role="list" aria-label="Social media links">
              <a href="/" className="social-link text-white" role="listitem" aria-label="Follow us on Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="/" className="social-link text-white" role="listitem" aria-label="Follow us on Twitter">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              <a href="/" className="social-link text-white" role="listitem" aria-label="Follow us on Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>
              <a href="/" className="social-link text-white" role="listitem" aria-label="Follow us on LinkedIn">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
        <hr className="footer-divider" />
        <div className="text-center text-muted">
          <p className="mb-0">&copy; {new Date().getFullYear()} Eco-Mart. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
