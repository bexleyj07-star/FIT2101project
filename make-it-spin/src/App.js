import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import SprintBoard from './components/SprintBoard';
import ProductBacklog from './components/ProductBacklog';
import TeamMemberPage from './components/TeamMemberPage';
import TeamDashboard from './components/TeamDashboard';
import Kanban from './components/Kanban';
import { BrowserRouter as Router, Route, Routes, Navigate, useNavigate } from 'react-router-dom';
import Login from './components/Login'; // Import the Login component
import ChangePassword from './components/ChangePassword'; // Import Change Password page

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Track if the user is logged in
  const [isAdmin, setIsAdmin] = useState(false); // Check if the user is an admin
  const navigate = useNavigate(); // For navigation

  // Function to handle log out
  const handleLogout = () => {
    setIsLoggedIn(false); // Set login status to false
    setIsAdmin(false); // Reset admin status
    navigate('/login'); // Redirect to the login page
  };

  return (
    <div className="App">
      {/* Only show the header if the user is logged in */}
      {isLoggedIn && <Header isAdmin={isAdmin} handleLogout={handleLogout} />}
      
      <main>
        <Routes>
          {/* If not logged in, always redirect to the login page */}
          {!isLoggedIn && <Route path="*" element={<Navigate to="/login" />} />}

          {/* Login page */}
          <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} setIsAdmin={setIsAdmin} />} />
          
          {/* Change Password page */}
          <Route path="/changepassword" element={isLoggedIn ? <ChangePassword /> : <Navigate to="/login" />} />
          
          {/* Sprint Board and Backlog, accessible only if logged in */}
          <Route path="/sprints" element={isLoggedIn ? <SprintBoard /> : <Navigate to="/login" />} />
          <Route path="/backlog" element={isLoggedIn ? <ProductBacklog /> : <Navigate to="/login" />} />
          
          {/* Admin routes only visible if logged in and admin */}
          <Route path="/teammembers" element={isLoggedIn && isAdmin ? <TeamMemberPage /> : <Navigate to="/login" />} />
          <Route path="/teamdash" element={isLoggedIn && isAdmin ? <TeamDashboard /> : <Navigate to="/login" />} />
          <Route path="/kanban/:id" element={isLoggedIn ? <Kanban /> : <Navigate to="/login" />} />

          {/* Default route redirects to Sprint Board */}
          <Route path="/" element={isLoggedIn ? <Navigate to="/sprints" /> : <Navigate to="/login" />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
