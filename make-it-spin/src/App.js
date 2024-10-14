import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import SprintBoard from './components/SprintBoard';
import ProductBacklog from './components/ProductBacklog';
import TeamMemberPage from './components/TeamMemberPage';
import TeamDashboard from './components/TeamDashboard';
import ChangePassword from './components/ChangePassword'; 
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Login from './components/Login'; 
import Kanban from './components/Kanban';

function App() {
  // Retrieve the login and userId from localStorage, if available
  const [isLoggedIn, setIsLoggedIn] = useState(() => JSON.parse(localStorage.getItem('isLoggedIn')) || false);
  const [isAdmin, setIsAdmin] = useState(() => JSON.parse(localStorage.getItem('isAdmin')) || false);
  const [userId, setUserId] = useState(() => localStorage.getItem('userId') || null);

  // Store the state in localStorage when it changes
  useEffect(() => {
    localStorage.setItem('isLoggedIn', JSON.stringify(isLoggedIn));
    localStorage.setItem('isAdmin', JSON.stringify(isAdmin));
    if (userId) {
      localStorage.setItem('userId', userId);
    }
  }, [isLoggedIn, isAdmin, userId]);

  return (
    <div className="App">
      {isLoggedIn && <Header isAdmin={isAdmin} setIsLoggedIn={setIsLoggedIn} />} 
      <main>
        <Routes>
          {!isLoggedIn && <Route path="*" element={<Navigate to="/login" />} />}
          <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} setIsAdmin={setIsAdmin} setUserId={setUserId} />} />
          <Route path="/sprints" element={isLoggedIn ? <SprintBoard /> : <Navigate to="/login" />} />
          <Route path="/backlog" element={isLoggedIn ? <ProductBacklog /> : <Navigate to="/login" />} />
          <Route path="/teammembers" element={isLoggedIn && isAdmin ? <TeamMemberPage /> : <Navigate to="/login" />} />
          <Route path="/teamdash" element={isLoggedIn && isAdmin ? <TeamDashboard /> : <Navigate to="/login" />} />
          <Route path="/changepassword" element={isLoggedIn && userId ? <ChangePassword userId={userId} /> : <Navigate to="/login" />} />
          <Route path="/" element={isLoggedIn ? <Navigate to="/sprints" /> : <Navigate to="/login" />} />
          <Route path="/kanban/:id" element={isLoggedIn ? <Kanban /> : <Navigate to="/login" />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
