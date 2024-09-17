import React from 'react';
import './SprintBoard.css';
import { useParams } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

// Function to format date from YYYY-MM-DD to MM/DD/YYYY
const formatDate = (dateString) => {
  const date = new Date(dateString);
  const month = date.getMonth() + 1; // Months are zero-based
  const day = date.getDate();
  const year = date.getFullYear();
  return `${day < 10 ? '0' + day : day}/${month < 10 ? '0' + month : month}/${year}`;
};

const SprintItem = ({ sprint, onDelete, onView }) => (
  <div className="sprint-item">
    <h3 className="sprint-name">{sprint.name}</h3>
    <p className="sprint-date">{formatDate(sprint.startDate)}</p> 
    <p className="sprint-date">{formatDate(sprint.endDate)}</p>
    <button className = "view-button" onClick={() => onView(sprint.id)}>View Sprint</button>
    <button className="delete-button" onClick={() => onDelete(sprint.id)}>Delete</button>
  </div>
);

const ListView = ({ sprints, onDelete, onView }) => (
  <div className="list-view">
    {sprints.map(sprint => (
      <SprintItem key={sprint.id} sprint={sprint} onDelete={onDelete} onView={onView} />
    ))}
  </div>
);

const SprintBoard = () => {
  const [sprints, setSprints] = React.useState([]);
  const [name, setName] = React.useState('');
  const [startDate, setStart] = React.useState('');
  const [endDate, setEnd] = React.useState('');
  const navigate = useNavigate()
  const params = useParams()
 

  const addSprint = () => {
    setSprints([...sprints, { id: Date.now(), name, startDate, endDate }]);
    setName('');
    setStart('');
    setEnd('');
  };

  const deleteSprint = (id) => {
    setSprints(sprints.filter(sprint => sprint.id !== id));
  };

  
  const viewSprint = (id) => {
    navigate('/sprintitem')
  }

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
        <br></br>
        <label for="start-date">Start date: </label>
        <input 
          type="date" 
          value={startDate} 
          id = "start-date"
          onChange={(e) => setStart(e.target.value)} 
        />
        <label for="end-date">End date: </label>
        <input 
          type="date" 
          value={endDate} 
          id = "end-date"
          onChange={(e) => setEnd(e.target.value)} 
        />
        <br></br>
        <button className="add-button" onClick={addSprint}>Add Sprint</button>
      </div>

      <h2>Sprints</h2>
      <ListView sprints={sprints} onDelete={deleteSprint} onView={viewSprint} />
    </div>
  );
};

export default SprintBoard;