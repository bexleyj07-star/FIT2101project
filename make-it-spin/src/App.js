import React from 'react'
import './App.css';
import Header from './components/Header';
import SprintBoard from './components/SprintBoard';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <SprintBoard />
      </main>
    </div>
  );
}

export default App;
