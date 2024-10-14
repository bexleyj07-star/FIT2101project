import React, { useState, useEffect } from 'react';
import './ChangePassword.css'; 
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { doc, getDoc, updateDoc } from "firebase/firestore"; 
import { db } from '../firebase'; 

const ChangePassword = ({ userId }) => {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');

  // Fetch user's current password from Firestore
  useEffect(() => {
    const fetchUserPassword = async () => {
      console.log(`Fetching password for userId: ${userId}`); // Debugging log

      try {
        const userDoc = doc(db, "team_members", userId); // Get user document by ID
        const docSnapshot = await getDoc(userDoc);

        if (docSnapshot.exists()) {
          const fetchedPassword = docSnapshot.data().password;
          console.log(`Fetched password: ${fetchedPassword}`); // Log fetched password
          setCurrentPassword(fetchedPassword);
        } else {
          console.error("User not found in Firestore");
          setError("User not found.");
        }
      } catch (error) {
        console.error("Error fetching user information:", error); // Log the error
        setError("Error fetching user information.");
      }
    };

    fetchUserPassword();
  }, [userId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Check if the old password matches the current password from Firestore
    if (oldPassword !== currentPassword) {
      setError("Old password is incorrect.");
      return;
    }

    // Check if the new password matches the confirm password
    if (newPassword !== confirmPassword) {
      setError("New password and confirm password do not match.");
      return;
    }

    // Check if the new password is the same as the old password
    if (oldPassword === newPassword) {
      setError("New password cannot be the same as the old password.");
      return;
    }

    // Update the password in Firestore
    try {
      const userDocRef = doc(db, "team_members", userId);
      await updateDoc(userDocRef, {
        password: newPassword, 
      });
      alert('Password changed successfully!');
    } catch (error) {
      console.error("Error updating password:", error); 
      setError("Error updating password.");
    }
  };

  return (
    <div className="change-password-container">
      <h2>Change Password</h2>

      {error && <p className="error-message">{error}</p>}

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
