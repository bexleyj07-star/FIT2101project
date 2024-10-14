import React, { useState } from 'react';
import './Header.css';
import { Link, useNavigate } from 'react-router-dom';

const Header = ({ isAdmin, handleLogout }) => {
  const [showSettings, setShowSettings] = useState(false); // For showing/hiding the settings menu
  const navigate = useNavigate();

  // Navigate to Change Password page
  const handleChangePassword = () => {
    setShowSettings(false); // Close the settings menu
    navigate('/changepassword'); // Navigate to the change password page
  };

  // Handle log out
  const handleLogOut = () => {
    setShowSettings(false); // Close the settings menu
    handleLogout(); // Log the user out
  };

  return (
    <header className="header">
      <div className="logo">
        <h1>MakeItSpin</h1>
      </div>
      <nav className="nav-bar">
        <ul>
          <li><Link to="/backlog">Product Backlog</Link></li>
          <li><Link to="/sprints">Sprints</Link></li>
          {isAdmin && (
            <>
              <li><Link to="/teamdash">Team Dashboard</Link></li>
              <li><Link to="/teammembers">Team Member Page</Link></li>
            </>
          )}
        </ul>
      </nav>

      {/* Settings Button */}
      <div className="settings-container">
        <button className="settings-button" onClick={() => setShowSettings(!showSettings)}>
          ⚙️
        </button>

        {/* Inline modal-like popup */}
        {showSettings && (
          <div className="settings-popup">
            <button className="popup-option" onClick={handleChangePassword}>Change Password</button>
            <button className="popup-option" onClick={handleLogOut}>Log Out</button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
