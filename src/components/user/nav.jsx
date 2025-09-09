import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

const Nav = () => {
  const [user, setUser] = useState(null);  // Placeholder user state
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark" style={{ backgroundColor: "#002147" }}>
      <div className="container">

        {/* Brand */}
        <NavLink className="navbar-brand d-flex align-items-center text-info fw-bold" to="/">
          <img
            src="/cycle-logo.svg"
            alt="Cycle Mart Logo"
            className="img-fluid me-2"
            style={{ height: "50px" }}
          />
          Cycle Mart
        </NavLink>

        {/* Hamburger Toggle for Mobile */}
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

        {/* Navigation Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <NavLink className="nav-link text-white" to="/" end>
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link text-white" to="/category">
                Products
              </NavLink>
            </li>

            <li className="nav-item">
              {user ? (
                <span className="nav-link text-white">Welcome, User</span>
              ) : (
                <NavLink className="nav-link text-white" to="/login">
                  Login
                </NavLink>
              )}
            </li>

            <li className="nav-item">
              <NavLink className="nav-link text-white" to="/supplier-module/sup-login">
              Supplier
              </NavLink>
            </li>

             <li className="nav-item">
              <NavLink className="nav-link text-white" to="/about">
              About Us
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link text-white" to="/contact">
                Contact Us 
              </NavLink>
            </li>

            {user && (
              <li className="nav-item">
                <button
                  className="btn btn-sm btn-warning text-dark"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </li>
            )}

          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
