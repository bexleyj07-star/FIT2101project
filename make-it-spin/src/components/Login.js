import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import './Login.css';
import { db } from '../firebase';
import { collection, getDocs } from 'firebase/firestore';

const Login = ({ setIsLoggedIn, setIsAdmin, setUserId }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate(); 

  // Fetch users from Firebase
  const getUsersFromFirebase = async () => {
    const usersReference = await getDocs(collection(db, 'team_members'));
    const users = [];
    usersReference.forEach((doc) => {
      users.push({ id: doc.id, username: doc.data().username, password: doc.data().password || doc.id, isAdmin: false });
    });
    return users;
  };

  // Fetch admins from Firebase
  const getAdminsFromFirebase = async () => {
    const adminsReference = await getDocs(collection(db, 'admins'));
    const admins = [];
    adminsReference.forEach((doc) => {
      admins.push({ id: doc.id, username: doc.data().user, password: doc.data().password || doc.id, isAdmin: true });
    });
    return admins;
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    const users = await getUsersFromFirebase();
    const admins = await getAdminsFromFirebase();
    const allUsers = [...users, ...admins];

    // Check if the entered credentials match any user
    const user = allUsers.find(
      (user) => user.username === username && user.password === password
    );

    if (user) {
      console.log(`${user.isAdmin ? 'Admin' : 'User'} login successful!`);
      setIsLoggedIn(true);
      setIsAdmin(user.isAdmin);
      setUserId(user.id);

      // Save login state to localStorage
      localStorage.setItem('isLoggedIn', true);
      localStorage.setItem('isAdmin', user.isAdmin);
      localStorage.setItem('userId', user.id);

      navigate(user.isAdmin ? '/teamdash' : '/sprints');
    } else {
      setError('Invalid username or password');
    }

    setUsername('');
    setPassword('');
  };

  return (
    <div className="container">
      <h2 className="title">MAKE IT SPIN</h2>
      <div className="login-container">
        <form onSubmit={handleSubmit} className="form">
          {error && <p className="error">{error}</p>}
          <div className="input-container">
            <h3 className="form-title">LOGIN</h3>
            <label htmlFor="username">Username:</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="input"
            />
          </div>
          <div className="input-container">
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input"
            />
          </div>
          <button type="submit" className="button">Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
