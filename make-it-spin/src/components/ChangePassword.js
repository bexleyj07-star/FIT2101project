import React, { useState } from 'react';
import './ChangePassword.css'; // Create this CSS file for styling
import { FaEye, FaEyeSlash } from 'react-icons/fa'; // Import eye icons for toggle

const ChangePassword = () => {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [showOldPassword, setShowOldPassword] = useState(false); // Toggle for old password
  const [showNewPassword, setShowNewPassword] = useState(false); // Toggle for new password
  const [showConfirmPassword, setShowConfirmPassword] = useState(false); // Toggle for confirm password

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      alert("Passwords don't match!");
      return;
    }
    // Implement password update logic here (e.g., Firebase authentication)
    alert('Password updated successfully!');
    // Optionally, redirect to another page
  };

  return (
    <div className="change-password-container">
      <h2>Change Password</h2>
      <form onSubmit={handleSubmit}>
        
        {/* Old Password */}
        <div className="form-group">
          <label>Old Password</label>
          <div className="password-container">
            <input 
              type={showOldPassword ? "text" : "password"} // Toggle between text/password
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              required
            />
            <button 
              type="button" 
              className="eye-button" 
              onClick={() => setShowOldPassword(!showOldPassword)}
            >
              {showOldPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
        </div>
        
        {/* New Password */}
        <div className="form-group">
          <label>New Password</label>
          <div className="password-container">
            <input 
              type={showNewPassword ? "text" : "password"} // Toggle between text/password
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
            <button 
              type="button" 
              className="eye-button" 
              onClick={() => setShowNewPassword(!showNewPassword)}
            >
              {showNewPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
        </div>

        {/* Confirm Password */}
        <div className="form-group">
          <label>Confirm New Password</label>
          <div className="password-container">
            <input 
              type={showConfirmPassword ? "text" : "password"} // Toggle between text/password
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
            <button 
              type="button" 
              className="eye-button" 
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
        </div>

        <button type="submit" className="saveButton">Set Password</button>
      </form>
    </div>
  );
};

export default ChangePassword;
