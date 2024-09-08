import React from 'react';
import './SprintBoard.css';

// Component to display individual sprint item
const SprintItem = ({ sprint, onDelete }) => (
  <div className="sprint-item">
    <h3 className="sprint-name">{sprint.name}</h3>
    <p className="sprint-date">{sprint.date}</p>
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