// TaskModal.js
import React, { useEffect, useState } from 'react';
import { collection, addDoc, doc, deleteDoc, getDocs, updateDoc, arrayUnion, getDoc } from 'firebase/firestore'; 
import { db } from '../firebase.js';
import './TaskModal.css'

const TaskModal = ({ sprint, onClose }) => {
  const [availableTasks, setAvailableTasks] = useState([]);
  const [assignedTasks, setAssignedTasks] = useState([]);

  // Fetching available tasks from the database
  const fetchAvailableTasks = async () => {
    try {
      const tasksSnapshot = await getDocs(collection(db, 'available_tasks')); // gets tasks
      // creating list of tasks
      const tasksList = tasksSnapshot.docs.map(doc => ({
        id: doc.id,
        Description: doc.data().Description,
        Status: doc.data().Status,
        BugStory: doc.data().BugStory,
        AssignedTeamMembers: doc.data().AssignedTeamMembers,
        StoryPoints: doc.data().StoryPoints,
        Tags: doc.data().Tags,
        Priority: doc.data().Priority,
        Name: doc.data().Name

      }));
      setAvailableTasks(tasksList); // sets the available tasks to match those in firestore
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  // Fetching the assigned tasks for a specific sprint
  const fetchAssignedTasks = async () => {
    try {
        const sprintDoc = await getDoc(doc(db, 'sprints', sprint.id));
  
        if (sprintDoc.exists()) {
          // Retrieve tasks stored in the sprint document
          const sprintData = sprintDoc.data();
          const tasksList = sprintData.sprintTasks || []; // fallback is an empty array
  
          // Set the assigned tasks state
          setAssignedTasks(tasksList);
        } else {
          console.log('Sprint not found');
        }
      } catch (error) {
        console.error('Error fetching sprint tasks:', error);
      }
  }

  // Function that allows the available tasks and assigned tasks to be fetched on load
  useEffect(() => {
    fetchAvailableTasks();
    fetchAssignedTasks();
  }, []);

  // Function to allocate a task to a sprint
  const allocateTask = async (task) => {
    try {
      // Remove the task from availableTasks collection
      await deleteDoc(doc(db, 'available_tasks', task.id));

      // Add the task to the sprint's tasks array
      await updateDoc(doc(db, 'sprints', sprint.id), {
        sprintTasks: arrayUnion(task),
      });

      // Update local state
      fetchAvailableTasks();
      fetchAssignedTasks();
    } catch (error) {
      console.error('Error allocating task:', error);
    }
  };

  // Prevent clicks inside modal content from closing the modal
  const handleModalClick = (event) => {
    event.stopPropagation();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={handleModalClick}>
        <h2>Manage Tasks for {sprint.name}</h2>
        <div className="task-columns">
          <div className="task-column">
            <h3>Available Tasks</h3>
            <ul className='no-bullets'>
              {availableTasks.map(task => (
                <li key={task.id} className='task-item'>
                  {task.Name} - {task.StoryPoints} points 
                  <button className = "assign-button" onClick={() => allocateTask(task)}>+</button>
                </li>
              ))}
            </ul>
          </div>
          <div className="task-column">
            <h3>Assigned Tasks</h3>
            <ul className='no-bullets'>
              {assignedTasks.map(task => (
                <li key={task.id} className='task-item'>{task.Name} - {task.StoryPoints} points </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="modal-actions">
          <button className = "done-button" onClick={onClose}>Done</button>
          <button className = "cancel-button" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default TaskModal;