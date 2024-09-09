// Header.js
import React from 'react';
import './Header.css'; // You'll style it separately

const Header = () => {
  return (
    <header className="header">
      <div className="logo">
        <h1>MakeItSpin</h1>
      </div>
      <nav className="nav-bar">
        <ul>
          <li><a href="./ProductBacklog.js">Product Backlog</a></li>
          <li><a href="/projects">Projects</a></li>
          <li><a href="/about">About</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;