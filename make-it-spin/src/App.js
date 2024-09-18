import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import SprintBoard from './components/SprintBoard';
import ProductBacklog from './components/ProductBacklog';
import TeamMemberPage from './components/TeamMemberPage';
import TeamDashboard from './components/TeamDashboard'
import SprintItem from './components/SprintItem';
import Sprint from './components/TestPage';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Login from './components/Login'; // Import the Login component

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // to track if the user is logged in

  return (
    <div className="App">
      <Header />
      <main>
        <Routes>
          {/* If not logged in, always redirect to login page */}
          {!isLoggedIn && <Route path="*" element={<Navigate to="/login" />} />}
          
          {/* Login page */}
          <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
          
          {/* Sprint Board and Backlog, accessible only if logged in */}
          <Route path="/sprints" element={isLoggedIn ? <SprintBoard /> : <Navigate to="/login" />} />
          <Route path="/backlog" element={isLoggedIn ? <ProductBacklog /> : <Navigate to="/login" />} />
          <Route path="/teammembers" element={isLoggedIn ? <TeamMemberPage /> : <Navigate to="/login" />} />
          <Route path="/teamdash" element={isLoggedIn ? <TeamDashboard /> : <Navigate to="/login" />} />
          <Route path="/sprintitem" element={isLoggedIn ? <SprintItem /> : <Navigate to="/login" />} />
          <Route path="/test" element={isLoggedIn ? <Sprint /> : <Navigate to="/login" />} />


          
          {/* Default route redirects to Sprint Board */}
          <Route path="/" element={isLoggedIn ? <Navigate to="/sprints" /> : <Navigate to="/login" />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;



