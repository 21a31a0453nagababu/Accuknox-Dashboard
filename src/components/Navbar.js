import React, { useState } from 'react';

const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <div className="navbar-search">
          <input
            type="text"
            placeholder="Search anything..."
            className="navbar-search-input"
          />
        </div>
      </div>

      <div className="navbar-right">
        <button className="icon-button" aria-label="Refresh">
          &#x21bb;
        </button>

        <button className="icon-button" aria-label="Options">
          &#8942;
        </button>

        <div className="dropdown">
          <button
            className="dropdown-button"
            onClick={toggleDropdown}
            aria-haspopup="true"
            aria-expanded={dropdownOpen}
          >
            Last 2 days &#x25BC;
          </button>
          {dropdownOpen && (
            <ul className="dropdown-menu">
              <li>Last 1 day</li>
              <li>Last 2 days</li>
              <li>Last 7 days</li>
              <li>Last 30 days</li>
            </ul>
          )}
        </div>

        <button className="icon-button" aria-label="Notifications">
          &#128276;
        </button>

        <button className="icon-button profile-button" aria-label="Profile">
          <img
            src="https://via.placeholder.com/32"
            alt="Profile"
            className="profile-icon"
          />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
