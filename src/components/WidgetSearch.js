import React from 'react';

const WidgetSearch = ({ searchTerm, onSearchChange }) => {
  return (
    <div className="search-container">
      <input
        type="text"
        className="search-input"
        placeholder="Search widgets..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Search widgets"
      />
    </div>
  );
};

export default WidgetSearch;
