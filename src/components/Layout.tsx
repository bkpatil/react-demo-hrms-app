import React, {  } from 'react';
import type { ReactNode } from "react";
import './Layout.css';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="layout">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <h1 className="logo">My App</h1>
          <nav className="nav">
            <ul className="nav-list">
              <li className="nav-item"><a href="/">Home</a></li>
              <li className="nav-item"><a href="/about">About</a></li>
              <li className="nav-item"><a href="/services">Services</a></li>
              <li className="nav-item"><a href="/contact">Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Main Container */}
      <div className="main-container">
        {/* Sidebar */}
        <aside className="sidebar">
          <h3 className="sidebar-title">Menu</h3>
          <ul className="sidebar-menu">
            <li className="sidebar-item"><a href="/dashboard">Dashboard</a></li>
            <li className="sidebar-item"><a href="/profile">Profile</a></li>
            <li className="sidebar-item"><a href="/settings">Settings</a></li>
            <li className="sidebar-item"><a href="/reports">Reports</a></li>
          </ul>
        </aside>

        {/* Main Content */}
        <main className="content">
          {children}
        </main>
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p>&copy; 2024 My App. All rights reserved.</p>
          <div className="footer-links">
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;