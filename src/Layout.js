import React from 'react';
import { Link, Outlet } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

const Layout = () => {
  return (
    <div className="d-flex flex-column min-vh-100">

      {/* HEADER */}
      <header className="bg-primary text-white py-3 shadow">
        <div className="container text-center">
          <h1 className="fw-bold">My App</h1>
          <p className="mb-0">Welcome to my website</p>
        </div>
      </header>

      {/* 🔥 NAVBAR HERE */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">MyApp</Link>

          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">About</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/service">Service</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/product">Product</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* MAIN CONTENT (changes per page) */}
      <main className="flex-grow-1">
        <div className="container py-5 text-center">
          <Outlet />
        </div>
      </main>

      {/* FOOTER */}
      <footer className="bg-dark text-white text-center py-3 mt-auto">
        <p className="mb-0">My App</p>
      </footer>

    </div>
  );
};

export default Layout;