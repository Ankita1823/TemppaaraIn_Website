import React from 'react';
import './SearchBar.css';

const SearchBar = () => {
  return (
    <div className="search-bar d-flex bg-light-gray rounded">
      <input type="text" placeholder="What are you looking for?" className="form-control border-0 bg-transparent" />
      <button className="btn border-0 px-3"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg></button>
    </div>
  );
};

export default SearchBar;
