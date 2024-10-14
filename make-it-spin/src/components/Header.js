import React from 'react';
import './Header.css';
import { Link } from 'react-router-dom';
import { FaCog } from 'react-icons/fa'; // Import a settings icon

const Header = ({ isAdmin }) => {
  return (
    <header className="header">
      <div className="logo">
        <h1>MakeItSpin</h1>
      </div>
      <nav className="nav-bar">
        <ul>
          <li><Link to="/backlog">Product Backlog</Link></li>
          <li><Link to="/sprints">Sprints</Link></li>
          {isAdmin && (<>
              <li><Link to="/teamdash">Team Dashboard</Link></li>
              <li><Link to="/teammembers">Team Member Page</Link></li></>)}
        </ul>
      </nav>
      {/* Add settings button on the right */}
      <div className="settings">
        <Link to="/settings">
          <FaCog size={24} title="Settings" className="settings-icon" />
        </Link>
      </div>
    </header>
  );
}

export default Header;
