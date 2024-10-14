import React, { useState } from 'react';
import './Header.css';
import { Link, useNavigate } from 'react-router-dom';
import { FaCog } from 'react-icons/fa'; // Import a settings icon

const Header = ({ isAdmin }) => {
  const [showModal, setShowModal] = useState(false); // State to toggle modal visibility
  const navigate = useNavigate(); // Use navigate to redirect on logout

  // Function to log out the user and navigate back to login
  const handleLogout = () => {
    // Perform any necessary logout logic (e.g., clearing user data)
    navigate('/login'); // Redirect to login page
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
          {isAdmin && (<>
            <li><Link to="/teamdash">Team Dashboard</Link></li>
            <li><Link to="/teammembers">Team Member Page</Link></li>
          </>)}
        </ul>
      </nav>

      {/* Settings Icon */}
      <div className="settings">
        <FaCog 
          size={24} 
          title="Settings" 
          className="settings-icon" 
          onClick={() => setShowModal(!showModal)} // Toggle modal on click
        />
      </div>

      {/* Modal Dropdown for settings */}
      {showModal && (
        <div className="dropdown-modal">
          <button 
            className="modal-button" 
            onClick={() => {
              setShowModal(false);
              navigate('/changepassword');
            }}
          >
            Change Password
          </button>
          <button 
            className="modal-button" 
            onClick={handleLogout}
          >
            Log Out
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
