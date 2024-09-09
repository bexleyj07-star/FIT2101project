import React from 'react'
import './App.css';
import Header from './components/Header';
import SprintBoard from './components/SprintBoard';
import ProductBacklog from './components/ProductBacklog';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Routes>
          <Route path="/sprints" element={<SprintBoard />} />
          <Route path="/backlog" element={<ProductBacklog />} />
          <Route path="/" element={<SprintBoard />} /> 
        </Routes>
      </main>
    </div>

  );
}

export default App;
