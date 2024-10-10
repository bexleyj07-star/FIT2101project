import React, { useState, useEffect } from 'react';
import { collection, getDocs, addDoc,deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase'; 
import './ProductBacklog.css';

const ProductBacklog = () => {
  const [tasks, setTasks] = useState([]);
  const [viewMode, setViewMode] = useState("list");

  const toggleViewMode = () => {
    setViewMode(viewMode === 'list' ? 'card' : 'list');
  };

  // This gets the data from the database as the page loads
  useEffect(() => {
    const fetchMembers = async () => {
      const taskCollection = collection(db, "available_tasks");
      const taskSnapshot = await getDocs(taskCollection);
      const taskList = taskSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      console.log(taskList);
      setTasks(taskList);
    };
    fetchMembers();
  }, []);


  const [showForm, setShowForm] = useState(false);
  const [newTask, setNewTask] = useState({
    name: "",
    tag: "",
    priority: "medium",
    storyPoints: 1,
    description: "",
    type: "story",
    teamMembers: "",
  });

  const handleInputChange = (e) => {
    setNewTask({ ...newTask, [e.target.name]: e.target.value });
  };

 
  const addNewItem = async () => {
    const strDate = new Date().toISOString();
    const newItem = {
      name: newTask.name,
      tag: newTask.tag,
      priority: newTask.priority,
      storyPoints: newTask.storyPoints,
      description: newTask.description, 
      type: newTask.type,
      teamMembers: newTask.teamMembers,
      MemberHistory: [{ name: newTask.teamMembers, date: strDate }],
    };
    const docRef = await addDoc(collection(db, "available_tasks"), newItem);
    setTasks([...tasks, { id: docRef.id, ...newItem }]);

    setNewTask({
      name: "",
      tag: "",
      priority: "medium",
      storyPoints: 1,
      description: "",
      type: "story",
      teamMembers: "",
    });

    setShowForm(false);
  };

  const toggleForm = () => {
    setShowForm(!showForm);
    if (!showForm) {
      setNewTask({
        name: '',
        tag: '',
        priority: 'medium',
        storyPoints: 1,
        description: '',
        type: 'story',
        teamMembers: '',
      });
      setIsEditing(false); 
    }
  };

  
  const handelDelete = async (task) => {
    await deleteDoc(doc(db, "available_tasks", task.id)); 
    setTasks((prevTasks) => prevTasks.filter(item => item.id !== task.id));
  };

  // State for tracking which task is being edited
  const [editTaskId, setEditTaskId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);


  //edited task
  const handelEdit = (task) => {
    setNewTask({
      name: task.name,
      tag: task.tag,
      priority: task.priority,
      storyPoints: task.storyPoints,
      description: task.description,
      type: task.type,
      teamMembers: task.teamMembers,
    });

    
    setEditTaskId(task.id); 
    setIsEditing(true); 
    setShowForm(true);
  };

  // updates a task to fire base
  const handleEditSubmit = async () => {
    if (!editTaskId) {
      console.log("No task ID");
      return;
    }
    const strDate = new Date().toISOString(); 
    const editedTask = tasks.find(task => task.id === editTaskId);
    
    const updatedTask = {
      name: newTask.name,
      description: newTask.description,
      type: newTask.type,
      storyPoints: newTask.storyPoints,
      tag: newTask.tag,
      priority: newTask.priority,
      teamMembers: newTask.teamMembers,
      MemberHistory: editedTask.MemberHistory 
      ? [...editedTask.MemberHistory, { name: newTask.teamMembers, date: strDate }]
      : [{ name: newTask.teamMembers, date: strDate }],
    };
    const docRef = doc(db, "available_tasks", editTaskId);

    await updateDoc(docRef, updatedTask); 

    setTasks((prevTasks) =>
      prevTasks.map((item) => 
        item.id === editTaskId ? { id: editTaskId, ...updatedTask } : item
      )
    );
      setNewTask({
      name: "",
      tag: "",
      priority: "medium",
      storyPoints: 1,
      description: "",
      type: "story",
      teamMembers: "",
    });

    setShowForm(false);
    setIsEditing(false); 
    setEditTaskId(null); 
    
  };


  const TaskCard = ({ task }) => {
    const [isOpen, setIsOpen] = useState(false); 
    return (
      <div style={styles.card}
      onClick={() =>setIsOpen(!isOpen)}
      >
        <div style={styles.cardButtons}>
          <button onClick={()=>handelEdit(task)}>Edit</button>
          <button onClick={() => handelDelete(task)}>Delete</button>
        </div>
        <h4>{task.name}</h4>
        <p>Tag: {task.tag}</p>
        <p>Story Points: {task.storyPoints}</p>
        <p>Priority: {task.priority}</p>
        {isOpen && (  
            <div className="task-details">
            <p>Description: {task.description}</p>
            <p>Type: {task.type}</p>
            <p>Team Members: {task.teamMembers}</p>
          </div>
        )}
        </div>
    );
  };


  const Task = ({ task }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div className="task" onClick={() => setIsOpen(!isOpen)}>
        <h3>{task.name}</h3>
        <p>Tag: {task.tag}</p>
        <p>Priority: {task.priority}</p>
        <p>Story Points: {task.storyPoints}</p>

        {isOpen && (
          <div className="task-details">
            <p>Description: {task.description}</p>
            <p>Type: {task.type}</p>
            <p>Assigned Team Members: {task.teamMembers}</p>
          </div>
        )}
        <div style={styles.task_buttons}>
        <button onClick={() => handelEdit(task)}>Edit</button>
        <button onClick={() => handelDelete(task)}>Delete</button>
      </div>
      </div>
    );
  };

  return (
    <div className="App">
      <h1>Product Backlog</h1>
      <button onClick={toggleForm}>
        {showForm ? "Cancel" : "Add New Task"}
      </button>

      <button onClick={toggleViewMode}>
        Switch to {viewMode === 'list' ? 'Card View' : 'List View'}
      </button>

      {showForm && (
        <div className="task-form">
          <input
            type="text"
            name="name"
            placeholder="Task Name"
            value={newTask.name}
            onChange={handleInputChange}
          />
          <select name="tag" value={newTask.tag} onChange={handleInputChange}>
            <option value="">Select Tag</option>
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
            <option value="API">API</option>
            <option value="Database">Database</option>
            <option value="Framework">Framework</option>
            <option value="Testing">Testing</option>
            <option value="UI">UI</option>
            <option value="UX">UX</option>
          </select>
          <select
            name="priority"
            value={newTask.priority}
            onChange={handleInputChange}
          >
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <input
            type="number"
            name="storyPoints"
            placeholder="Story Points"
            value={newTask.storyPoints}
            min={1}
            max={10}
            onChange={handleInputChange}
          />
          <textarea
            name="description"
            placeholder="Description"
            value={newTask.description}
            onChange={handleInputChange}
          />
          <select name="type" value={newTask.type} onChange={handleInputChange}>
            <option value="story">Story</option>
            <option value="bug">Bug</option>
          </select>
          <input
            type="text"
            name="teamMembers"
            placeholder="Team Members (comma separated)"
            value={newTask.teamMembers}
            onChange={handleInputChange}
          />
          <button onClick={isEditing ? handleEditSubmit : addNewItem}>
            {isEditing ? 'Update Task' : 'Add Task'}</button>
        </div>
      )}

      {viewMode === 'list' ? (
        <div className="task-list">
          {tasks.length > 0 ? (
            tasks.map((task, index) => <Task key={index} task={task} />)
          ) : (
            <p>No tasks available. Add a new task to get started.</p>
          )}
        </div>
      ):(
        <div style={styles.kanbanBoard}>
        {tasks.length > 0 ? (
          tasks.map((task, index) => <TaskCard key={index} task={task} />)
        ) : (
          <p>No tasks available. Add a new task to get started.</p>
        )}
      </div>
      )}
    </div>
  );
};

const styles = {
  kanbanBoard: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap', 
  },
  card: {
    backgroundColor: '#fff',
    padding: '10px',
    margin: '10px',
    border: '2px solid #ddd',
    borderRadius: '4px',
    boxShadow: '0px 0px 5px rgba(0, 0, 0, 0.1)',
    width: '250px', 
    cursor: 'pointer', 
  },
  cardButtons: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '10px',
  },

  task_buttons: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '10px',
  },

  task_button: {
    backgroundColor: '#ccc',
    color: 'black',
    border: '1px solid #999',
    borderRadius: '3px',
    padding: '5px 10px',
  },
};

export default ProductBacklog;