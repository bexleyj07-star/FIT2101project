import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // For navigation after login
import leftImage from './pic1.png';
import './Login.css';
import { db } from '../firebase.js'
import { collection, getDocs } from 'firebase/firestore';


//Component for login
const Login = ({ setIsLoggedIn }) => {

   //state varible for username
  const [username, setUsername] = useState('');
  //state variable for password
  const [password, setPassword] = useState('');
  //state variable for when they enter wrong user/password
  const [error, setError] = useState('');
  //keeps track weather we are entering as a admin or a user. Set to false at start.
  const [isAdmin, setIsAdmin] = useState(false);
  const navigate = useNavigate(); // To navigate after successful login
  const [users, setUsers] = useState([]); // Added a state for users fetched from our firebase database
  const [admins, setAdmins] = useState([]); // Added a state for admins fetched from our firebase database

  const getUsersFromFirebase = async () => {
      // Get infro from database
      const usersReference = await getDocs(collection(db, 'team_members'));
      const users = [];
      usersReference.forEach((doc) => {
        // Add each user from data base into this array
        users.push({ username: doc.data().email, password: doc.data().password || doc.id });
      });
      return users
    }
  
  const getAdminsFromFirebase = async () => {
    // Get infro from database
    const adminsReference = await getDocs(collection(db, 'admins'));
    const admins = [];
    adminsReference.forEach((doc) => {
      // Add each admin from data base into this array
      admins.push({ username: doc.data().user, password: doc.data().password || doc.id });
    });
    return admins
  }

  const handleSubmit = async (e) => {
    e.preventDefault(); //stops the form from refreshing the page
    //checks if isAdmin set to true, if so then userList is set to the admins list, otherwise its user list
    let userList;
    if (!isAdmin) {
      userList = await getUsersFromFirebase(); 
    } else {
      userList = await getAdminsFromFirebase();
    }

    //searches the list for a username and password that match from what was entered in the login form
    const user = userList.find(
      (user) => user.username === username && user.password === password
    );
    // if a match is found
    if (user) {
      console.log(`${isAdmin ? 'Admin' : 'User'} login successful!`);
      setIsLoggedIn(true); // Update login state
      navigate('/sprints'); // Redirect to sprint page
    } else {
      setError('Invalid username or password');
    }

    setUsername('');
    setPassword('');
  };

  const toggleAdminLogin = () => {
    setIsAdmin(!isAdmin);
    setError('');
    setUsername('');
    setPassword('');
  };

  return (
    <div className="container">
      <div className="login-container">
        <form onSubmit={handleSubmit} className="form">
          {/*chenges the top to say Admin or user login depending on what isAdmin is*/}
          <h2>{isAdmin ? 'Admin Login' : 'User Login'}</h2>
          {error && <p className="error">{error}</p>}
          <div className="input-container">
            <label>Username:</label>
            <input
              type="text"
              value={username}
              //updates password
              onChange={(e) => setUsername(e.target.value)}
              className="input"
            />
          </div>
          <div className="input-container">
            <label>Password:</label>
            <input
              type="password"
              value={password}
              //updates password
              onChange={(e) => setPassword(e.target.value)}
              className="input"
            />
          </div>
          {/* This is the submit button for the form */}
          <button type="submit" className="button">Login</button>
          <button type="button" onClick={toggleAdminLogin} className="toggle-button">
            Switch to {isAdmin ? 'User' : 'Admin'} Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;