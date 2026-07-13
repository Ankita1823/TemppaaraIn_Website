import React from 'react';
import './AnnouncementBar.css';

const AnnouncementBar = () => {
  return (
    <div className="announcement-bar bg-black text-white py-2">
      <div className="container d-flex justify-content-between align-items-center">
        <div className="text-center flex-grow-1">
          <span>Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!</span>
          <a href="/" className="text-white ms-2 text-decoration-underline fw-bold" aria-label="Shop now">Shop Now</a>
        </div>
        <select className="bg-transparent text-white border-0">
          <option>English</option>
        </select>
      </div>
    </div>
  );
};

export default AnnouncementBar;
