import React from 'react';
import './SprintBoard.css';

// Function to format date from YYYY-MM-DD to MM/DD/YYYY
const formatDate = (dateString) => {
  const date = new Date(dateString);
  const month = date.getMonth() + 1; // Months are zero-based
  const day = date.getDate();
  const year = date.getFullYear();
  return `${day < 10 ? '0' + day : day}/${month < 10 ? '0' + month : month}/${year}`;
};

const SprintItem = ({ sprint, onDelete }) => (
  <div className="sprint-item">
    <h3 className="sprint-name">{sprint.name}</h3>
    <p className="sprint-date">{formatDate(sprint.date)}</p>
    <button className="delete-button" onClick={() => onDelete(sprint.id)}>Delete</button>
  </div>
);

const ListView = ({ sprints, onDelete }) => (
  <div className="list-view">
    {sprints.map(sprint => (
      <SprintItem key={sprint.id} sprint={sprint} onDelete={onDelete} />
    ))}
  </div>
);

const SprintBoard = () => {
  const [sprints, setSprints] = React.useState([]);
  const [name, setName] = React.useState('');
  const [date, setDate] = React.useState('');

  const addSprint = () => {
    setSprints([...sprints, { id: Date.now(), name, date }]);
    setName('');
    setDate('');
  };

  const deleteSprint = (id) => {
    setSprints(sprints.filter(sprint => sprint.id !== id));
  };

  return (
    <div className="sprint-board">
      <div className="controls">
        <h2>Add Sprint</h2> 
        <input 
          type="text" 
          placeholder="Sprint name" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
        />
        <input 
          type="date" 
          value={date} 
          onChange={(e) => setDate(e.target.value)} 
        />
        <button onClick={addSprint}>Add Sprint</button>
      </div>

      <h2>Sprints</h2>
      <ListView sprints={sprints} onDelete={deleteSprint} />
    </div>
  );
};

export default SprintBoard;