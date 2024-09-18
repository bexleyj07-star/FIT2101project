import React from 'react';
import './SprintBoard.css';
import { useParams } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';


const dummyTasks = [
  {
    id: 1,
    name: 'Task 1',
    description: 'Do this task',
  },
  {
    id: 2,
    name: 'Task 2',
    description: 'Do this task as well',
  }
]

// Function to format date from YYYY-MM-DD to MM/DD/YYYY
const formatDate = (dateString) => {
  const date = new Date(dateString);
  const month = date.getMonth() + 1; // Months are zero-based
  const day = date.getDate();
  const year = date.getFullYear();
  return `${day < 10 ? '0' + day : day}/${month < 10 ? '0' + month : month}/${year}`;
};


const SprintItem = ({ sprint, onDelete, onView, onChange}) => {
  const handleTaskChange = (event) => {
    const taskId = event.target.value;
    if (taskId) {
      onChange(sprint.id, parseInt(taskId, 10));
    }
  };
  return(
    <div className="sprint-item">
      <h3 className="sprint-name">{sprint.name}</h3>
      <p className="sprint-date">{formatDate(sprint.startDate)}</p> 
      <p className="sprint-date">{formatDate(sprint.endDate)}</p>
      <button className = "view-button" onClick={() => onView(sprint.id)}>View Sprint</button>
      <select id="task-select" onChange={handleTaskChange}>
        <option defaultValue disabled>Select Task</option>
        {dummyTasks.map(task => (
          <option key={task.id} value={task.id}>
            {task.name}
          </option>
        ))}
      </select>
      <button className="delete-button" onClick={() => onDelete(sprint.id)}>Delete</button>
    </div>
  );
};

const ListView = ({ sprints, onDelete, onView, onChange }) => (
  <div className="list-view">
    {sprints.map(sprint => (
      <SprintItem key={sprint.id} sprint={sprint} onDelete={onDelete} onView={onView} onChange={onChange} />
    ))}
  </div>
);

const SprintBoard = () => {
  const [sprints, setSprints] = React.useState([]);
  const [name, setName] = React.useState('');
  const [startDate, setStart] = React.useState('');
  const [endDate, setEnd] = React.useState('');
  const [tasks, setTasks] = React.useState([])
  const navigate = useNavigate()
  const params = useParams()
 

  const addSprint = () => {
    setSprints([...sprints, { id: Date.now(), name, startDate, endDate }]);
    setName('');
    setStart('');
    setEnd('');
    setTasks([]);
  };

  const deleteSprint = (id) => {
    setSprints(sprints.filter(sprint => sprint.id !== id));
  };

  
  const viewSprint = (id) => {
    navigate('/sprintitem');
  }

  const addTask = (sprintId, taskId) => {

    const task = dummyTasks.find(task => task.id === taskId);
    if (task) {
      console.log("Added task")
      const updatedSprints = sprints.map(sprint =>
        sprint.id === sprintId
          ? { ...sprint, tasks: [...tasks, task] }
          : sprint
      );
      setSprints(updatedSprints);
    }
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
      <ListView sprints={sprints} onDelete={deleteSprint} onView={viewSprint} onChange={addTask}/>
    </div>
  );
};

export default SprintBoard;