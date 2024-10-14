import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import SprintBoard from './components/SprintBoard';
import ProductBacklog from './components/ProductBacklog';
import TeamMemberPage from './components/TeamMemberPage';
import TeamDashboard from './components/TeamDashboard';
import ChangePassword from './components/ChangePassword'; // Import ChangePassword component
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Login from './components/Login'; 

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // to track if the user is logged in
  const [isAdmin, setIsAdmin] = useState(false); // used to check if user is an admin

  return (
    <div className="App">
      {isLoggedIn && <Header isAdmin={isAdmin} setIsLoggedIn={setIsLoggedIn} />} 
      <main>
        <Routes>
          {/* If not logged in, always redirect to login page */}
          {!isLoggedIn && <Route path="*" element={<Navigate to="/login" />} />}
          
          {/* Login page */}
          <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} setIsAdmin={setIsAdmin} />} />
          
          {/* Sprint Board and Backlog, accessible only if logged in */}
          <Route path="/sprints" element={isLoggedIn ? <SprintBoard /> : <Navigate to="/login" />} />
          <Route path="/backlog" element={isLoggedIn ? <ProductBacklog /> : <Navigate to="/login" />} />
          <Route path="/teammembers" element={isLoggedIn && isAdmin ? <TeamMemberPage /> : <Navigate to="/login" />} />
          <Route path="/teamdash" element={isLoggedIn && isAdmin ? <TeamDashboard /> : <Navigate to="/login" />} />
          <Route path="/changepassword" element={isLoggedIn ? <ChangePassword userId="yourUserId" /> : <Navigate to="/login" />} /> {/* Change Password route */}

          {/* Default route redirects to Sprint Board */}
          <Route path="/" element={isLoggedIn ? <Navigate to="/sprints" /> : <Navigate to="/login" />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
