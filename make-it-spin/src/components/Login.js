import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // For navigation after login
import './Login.css';
import { db } from '../firebase.js'
import { collection, getDocs } from 'firebase/firestore';


//Component for login
const Login = ({ setIsLoggedIn, setIsAdmin }) => {

    //state varible for username
  const [username, setUsername] = useState('');
  //state variable for password
  const [password, setPassword] = useState('');
  //state variable for when they enter wrong user/password
  const [error, setError] = useState('');
  const navigate = useNavigate(); // To navigate after successful login

  const getUsersFromFirebase = async () => {
    // Get infro from database
    const usersReference = await getDocs(collection(db, 'team_members'));
    const users = [];
    usersReference.forEach((doc) => {
      // Add each user from data base into this array
      users.push({ username: doc.data().username, password: doc.data().password || doc.id, isAdmin: false });
    });
    return users
  }

  const getAdminsFromFirebase = async () => {
    // Get infro from database
    const adminsReference = await getDocs(collection(db, 'admins'));
    const admins = [];
    adminsReference.forEach((doc) => {
      // Add each admin from data base into this array
      admins.push({ username: doc.data().user, password: doc.data().password || doc.id, isAdmin: true });
    });
    return admins
  }

  const handleSubmit = async (e) => {
    e.preventDefault(); //stops the form from refreshing the page
    const users = await getUsersFromFirebase();
    const admins = await getAdminsFromFirebase();
    const allUsers = [...users, ...admins];

    //searches the list for a username and password that match from what was entered in the login form
    const user = allUsers.find(
      (user) => user.username === username && user.password === password
    );
    // if a match is found
    if (user) {
      console.log(`${user.isAdmin ? 'Admin' : 'User'} login successful!`);
      setIsLoggedIn(true); // Update login state
      setIsAdmin(user.isAdmin); 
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
            <label>Username:</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="input"
            />
          </div>
          <div className="input-container">
            <label>Password:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input"
            />
          </div>
          {/* This is the submit button for the form */}
          <button type="submit" className="button">Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;