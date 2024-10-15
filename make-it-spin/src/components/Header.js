import React, { useState, useEffect, useRef } from 'react';
import './Header.css';
import { Link, useNavigate } from 'react-router-dom'; 

const Header = ({ isAdmin, setIsLoggedIn }) => {
  const [showSettings, setShowSettings] = useState(false);
  const navigate = useNavigate(); 
  const settingsRef = useRef(null); // Reference for the settings popup

  const logOutHandler = () => {
    setIsLoggedIn(false);
    navigate('/login'); 
  };

  // Detect clicks outside the settings popup
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (settingsRef.current && !settingsRef.current.contains(event.target)) {
        setShowSettings(false); // Close the settings popup
      }
    };

    if (showSettings) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showSettings]);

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
      <div className="settings-container" ref={settingsRef}>
        <button className="settings-button" onClick={() => setShowSettings(!showSettings)}>
          <span role="img" aria-label="settings">⚙️</span>
        </button>
        {showSettings && (
          <div className="settings-popup">
            <button className="popup-option" onClick={() => navigate('/changepassword')}>
              Change Password
            </button>
            <button className="popup-option" onClick={logOutHandler}>
              Log Out
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
