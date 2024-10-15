import React, { useState, useEffect } from 'react';
import './ChangePassword.css'; 
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';

const ChangePassword = ({ userId }) => {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');

  // Fetch the current password from Firestore
  useEffect(() => {
    const fetchCurrentPassword = async () => {
      try {
        const userDoc = doc(db, 'team_members', userId);
        const docSnapshot = await getDoc(userDoc);
        
        if (docSnapshot.exists()) {
          const storedPassword = docSnapshot.data().password;
          setCurrentPassword(storedPassword);
        } else {
          setError('Cannot change password as Admin');
        }
      } catch (error) {
        setError('Error fetching user information.');
      }
    };
    fetchCurrentPassword();
  }, [userId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (oldPassword !== currentPassword) {
      setError('Old password is incorrect.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('New password and confirm password do not match.');
      return;
    }

    if (oldPassword === newPassword) {
      setError('New password cannot be the same as the old password.');
      return;
    }

    try {
      const userDocRef = doc(db, 'team_members', userId);
      await updateDoc(userDocRef, {
        password: newPassword
      });
      setSuccess('Password changed successfully.');
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (error) {
      setError('Failed to update password. Please try again.');
    }
  };

  return (
    <div className="change-password-container">
      <h2>Change Password</h2>

      {/* Error and Success Messages */}
      {error && <p className="error-message">{error}</p>}
      {success && <p className="success-message">{success}</p>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Old Password</label>
          <div className="password-container">
            <input 
              type={showOldPassword ? "text" : "password"} 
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

        <div className="form-group">
          <label>New Password</label>
          <div className="password-container">
            <input 
              type={showNewPassword ? "text" : "password"} 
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

        <div className="form-group">
          <label>Confirm New Password</label>
          <div className="password-container">
            <input 
              type={showConfirmPassword ? "text" : "password"} 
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
