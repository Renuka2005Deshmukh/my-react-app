import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-success shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold d-flex align-items-center" to="/">
          <img 
            src="/images/logo.png" // CORRECTED PATH
            alt="KrushiVaani Logo" 
            height="40"
            className="me-2"
          />
          KrushiVaani
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            {/* NavLink items remain the same */}
            <li className="nav-item">
              <NavLink className="nav-link" aria-current="page" to="/" end>
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/crop-recommendation">
                Crop
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/fertilizer-recommendation">
                Fertilizer
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/disease-detection">
                Disease
              </NavLink>
            </li>
             <li className="nav-item">
              <NavLink className="nav-link" to="/weather-alert">
                Weather
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/login">
                Login
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;