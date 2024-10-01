import React, { useState, useEffect } from 'react';
import { collection, getDocs, addDoc, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';
import './ProductBacklog.css'

const ProductBacklog = () => {
  const [tasks, setTasks] = useState([]);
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

  const handleAddTask = () => {
    setTasks([...tasks, newTask]);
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
      </div>
    );
  };

  return (
    <div className="App">
      <h1>Product Backlog</h1>
      <button onClick={toggleForm}>
        {showForm ? "Cancel" : "Add New Task"}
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
          <button onClick={handleAddTask}>Add Task</button>
        </div>
      )}

      <div className="task-list">
        {tasks.length > 0 ? (
          tasks.map((task, index) => <Task key={index} task={task} />)
        ) : (
          <p>No tasks available. Add a new task to get started.</p>
        )}
      </div>
    </div>
  );
};

export default ProductBacklog;