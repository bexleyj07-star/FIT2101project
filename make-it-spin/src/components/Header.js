// Header.js
import React from 'react';
import './Header.css';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="header">
      <div className="logo">
        <h1>MakeItSpin</h1>
      </div>
      <nav className="nav-bar">
        <ul>
          <li><Link to="/backlog">Product Backlog</Link></li>
          <li><Link to="/sprints">Sprints</Link></li>
          <li><Link to="/teamdash">Team Dashboard</Link></li>
          <li><Link to="/teammembers">Team Member Page</Link></li>
          <li><Link to="/test">Test Page</Link></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;