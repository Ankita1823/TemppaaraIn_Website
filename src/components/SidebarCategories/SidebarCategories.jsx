import React from 'react';
import './SidebarCategories.css';

const SidebarCategories = () => {
  const categories = [
    "Woman's Fashion",
    "Men's Fashion",
    "Electronics",
    "Home & Lifestyle",
    "Medicine",
    "Sports & Outdoor",
    "Baby's & Toys",
    "Groceries & Pets",
    "Health & Beauty"
  ];

  return (
    <div className="sidebar-categories">
      <ul className="list-unstyled">
        {categories.map((cat, idx) => (
          <li key={idx} className="py-2 d-flex justify-content-between align-items-center">
            <span>{cat}</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SidebarCategories;
