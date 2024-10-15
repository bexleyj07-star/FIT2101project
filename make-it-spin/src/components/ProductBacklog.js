import React, { useState, useEffect } from 'react';
import { collection, getDocs, addDoc,deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase'; 
import './ProductBacklog.css';
import { FaEdit, FaTrashAlt } from 'react-icons/fa';

// This sets up the various states needed to handle different functionality
const ProductBacklog = () => {
  const [tasks, setTasks] = useState([]);
  const [viewMode, setViewMode] = useState("list");
  const [teamMembers, setTeamMembers] = useState([]);
  const [errors, setErrors] = useState([]);
  const [filterTag, setFilterTags] = useState('');
  const [sortOption, setSortOption] = useState('');
  const [isSortReversed, setIsSortReversed] = useState(false);
  

  const toggleViewMode = () => {
    setViewMode(viewMode === 'list' ? 'card' : 'list');
  };

  // This gets the data from the database as the page loads
  useEffect(() => {
    const fetchTasks = async () => {
      const taskCollection = collection(db, "available_tasks");
      const taskSnapshot = await getDocs(taskCollection);
      const taskList = taskSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      console.log(taskList);
      setTasks(taskList);
    };

    //This grabs the list of current team members to store for the team member selection
    const fetchTeamMembers = async () => {
      const teamMembersCollection = collection(db, "team_members");
      const teamMembersSnapshot = await getDocs(teamMembersCollection);
      const teamMembersList = teamMembersSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setTeamMembers(teamMembersList);
    };
    fetchTasks();
    fetchTeamMembers();
  }, []);


  //sets the state for a new form
  const [showForm, setShowForm] = useState(false);
  const [newTask, setNewTask] = useState({
    Name: "",
    Tags: "",
    Priority: "",
    StoryPoints: "",
    Description: "",
    BugStory: "",
    AssignedTeamMembers: "",
    Status: "not started",
    DateCompleted: null,
    CreationDate: '',
  });

  const handleInputChange = (e) => {
    setNewTask({ ...newTask, [e.target.name]: e.target.value });
    setErrors({...errors, [e.target.name]: ''});
  };

  //Handles the logic for the input validation
  const validation = () => {
    const newErrors = {};
    if (!newTask.Name) newErrors.Name = 'Task name is required';
    if (!newTask.Tags) newErrors.Tags = 'Tag selection is required';
    if (!newTask.Priority) newErrors.Priority = 'Priority selection is required';
    if (!newTask.Description) newErrors.Description = 'Task Description is Required';
    if (!newTask.BugStory) newErrors.BugStory = 'Select if Task is a Bug or Story *Required';
    if (!newTask.AssignedTeamMembers) newErrors.AssignedTeamMembers = 'Team Member Selection required';

    if (!newTask.StoryPoints) {
      newErrors.StoryPoints = "Please pick a Story Point value";
  } else if (newTask.StoryPoints < 1 || newTask.StoryPoints > 10) {
      newErrors.StoryPoints = "Story Points must be between 1 and 10 (inclusive)";
  }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0;
  };

  //Collectivly this part takes the data from the input fields and saves a new task in the database
  const addNewItem = async () => {
    if (!validation()) {
      return;
    }

    const currentDate = new Date().toISOString();
    
    const newItem = {
      Name: newTask.Name,
      Tags: newTask.Tags,
      Priority: newTask.Priority,
      StoryPoints: newTask.StoryPoints,
      Description: newTask.Description, 
      BugStory: newTask.BugStory,
      AssignedTeamMembers: newTask.AssignedTeamMembers,
      Status: newTask.Status,
      DateCompleted: newTask.DateCompleted,
      CreationDate: currentDate,
      MemberHistory: [{ name: newTask.AssignedTeamMembers, date: currentDate }]
    };
    const docRef = await addDoc(collection(db, "available_tasks"), newItem);
    setTasks([...tasks, { id: docRef.id, ...newItem }]);

    setNewTask({
      Name: "",
      Tags: "",
      Priority: "",
      StoryPoints: "",
      Description: "",
      BugStory: "",
      AssignedTeamMembers: "",
      Status: "not started",
      DateCompleted: null,
      CreationDate: '',
    });

    setShowForm(false);
  };

  const toggleForm = () => {
    setShowForm(!showForm);
    if (!showForm) {
      setNewTask({
        Name: '',
        Tags: '',
        Priority: '',
        StoryPoints: '',
        Description: '',
        BugStory: '',
        AssignedTeamMembers: '',
        Status: 'not started',
        DateCompleted: null,
      });
      setErrors({});
      setIsEditing(false); 
    }
  };

  //handles the deletion of tasks
  const handelDelete = async (task) => {
    const taskDocRef = doc(db, "available_tasks", task.id);
    await deleteDoc(taskDocRef); 
    setTasks((prevTasks) => prevTasks.filter(item => item.id !== task.id));
  };

  // State for tracking which task is being edited
  const [editTaskId, setEditTaskId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const currentDate = new Date().toISOString();
  //edited task
  const handelEdit = (task) => {
    setNewTask({
      Name: task.Name,
      Tags: task.Tags,
      Priority: task.Priority,
      StoryPoints: task.StoryPoints,
      Description: task.Description,
      BugStory: task.BugStory,
      AssignedTeamMembers: task.AssignedTeamMembers,
      Status: task.Status,
      DateCompleted: task.DateCompleted,
    });

    
    setEditTaskId(task.id); 
    setIsEditing(true); 
    setShowForm(true);
  };

  // updates a task to fire base based on the modifications you made
  const handleEditSubmit = async () => {
    if (!editTaskId) {
      return;
    }

    if (!validation()) {
      return;
    }
    const editedTask = tasks.find(task => task.id === editTaskId);

    const updatedTask = {
      Name: newTask.Name,
      Description: newTask.Description,
      BugStory: newTask.BugStory,
      StoryPoints: newTask.StoryPoints,
      Tags: newTask.Tags,
      Priority: newTask.Priority,
      AssignedTeamMembers: newTask.AssignedTeamMembers,
      Status: newTask.Status,
      DateCompleted: newTask.DateCompleted,
      CreationDate: tasks.find(task => task.id === editTaskId).CreationDate,
      MemberHistory: editedTask.MemberHistory 
      ? [...editedTask.MemberHistory, { name: newTask.AssignedTeamMembers, date: currentDate }]
      : [{ name: newTask.AssignedTeamMembers, date: currentDate }],

    };
    const docRef = doc(db, "available_tasks", editTaskId);

    await updateDoc(docRef, updatedTask); 

    setTasks((prevTasks) =>
      prevTasks.map((item) => 
        item.id === editTaskId ? { id: editTaskId, ...updatedTask } : item
      )
    );
      setNewTask({
      Name: "",
      Tags: "",
      Priority: "",
      StoryPoints: "",
      Description: "",
      BugStory: "",
      AssignedTeamMembers: "",
      Status: "not started",
      DateCompleted: null,
      CreationDate: '', 
    });

    setShowForm(false);
    setIsEditing(false); 
    setEditTaskId(null); 
    
  };

  //the logic to handle the reversal of the sorted tasks
  const handleSortChange = (sortKey) => {
    if (sortOption === sortKey) {
      setIsSortReversed(!isSortReversed);
    } else {
      setSortOption(sortKey);
      setIsSortReversed(false); 
    }
  };

  //the logic used to actually sort the tasks into the lists needed to display them in their sorted forms
  const sortTasks = (tasks) => {
    if (!sortOption) return tasks; 

    const sortedTasks = [...tasks].sort((a,b) => {
      if (sortOption === 'Priority') {
        const priorityOrder = { high: 1, medium: 2, low: 3 };
        return priorityOrder[a.Priority] - priorityOrder[b.Priority];
      } else if (sortOption === 'CreationDate') {
        return new Date(a.CreationDate) - new Date(b.CreationDate);
      }
      return 0;
    });
    return isSortReversed ? sortedTasks.reverse() : sortedTasks;
  };


  const filteredTasks = tasks.filter(task => {
    return (filterTag === '' || task.Tags === filterTag);
  });

  //handles the presentation of tasks
  const TaskCard = ({ task }) => {
    const [isOpen, setIsOpen] = useState(false); 
    return (
      <div className="card"
      onClick={() =>setIsOpen(!isOpen)}
      >
        <div className="card-buttons">
          <button onClick={()=>handelEdit(task)}>Edit</button>
          <button onClick={() => handelDelete(task)}>Delete</button>
        </div>
        <h4>{task.Name}</h4>
        <p>Tags: {task.Tags}</p>
        <p>Story Points: {task.StoryPoints}</p>
        <p>Priority: {task.Priority}</p>
        {isOpen && (  
            <div className="task-details">
            <p>Description: {task.Description}</p>
            <p>BugStory: {task.BugStory}</p>
            <p>Team Members: {task.AssignedTeamMembers}</p>
          </div>
        )}
        </div>
    );
  };
  const Task = ({ task }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div className="task" onClick={() => setIsOpen(!isOpen)}>
        <h3>{task.Name}</h3>
        <p>Tags: {task.Tags}</p>
        <p>Priority: {task.Priority}</p>
        <p>Story Points: {task.StoryPoints}</p>

        {isOpen && (
          <div className="task-details">
            <p>Description: {task.Description}</p>
            <p>BugStory: {task.BugStory}</p>
            <p>Assigned Team Members: {task.AssignedTeamMembers}</p>
          </div>
        )}
        <div className="task-buttons">
        <button onClick={() => handelEdit(task)}><FaEdit /> </button>
        <button onClick={() => handelDelete(task)}><FaTrashAlt /> </button>
      </div>
      </div>
    );
  };

  return (
    //Handles the presentation of the page 
    //Lines 323-328 handle the presentation of the top of the page
    //Lines 329-434 handles how the page should look when youve clicked to add a task
    //Lines 435-456 handles showing the tasks when they're in list format
    //Lines 456-476 handles showing the tasks when in kanban format
    <div className="ProductBacklog">
      <h1>Product Backlog</h1>
      <button onClick={toggleForm}> 
        {showForm ? "Cancel" : "Add New Task"}
      </button>
      
      <button onClick={toggleViewMode}>
        Switch to {viewMode === 'list' ? 'Card View' : 'List View'}
      </button>

      <select value={filterTag} onChange={(e) => setFilterTags(e.target.value)}>
        <option value="">No Tag Filter</option>
        <option value="Frontend">Frontend</option>
        <option value="Backend">Backend</option>
        <option value="API">API</option>
        <option value="Database">Database</option>
        <option value="Framework">Framework</option>
        <option value="Testing">Testing</option>
        <option value="UI">UI</option>
        <option value="UX">UX</option>
      </select>

      <div>
        <button onClick={() => handleSortChange('Priority')}>
          Sort by Priority {sortOption === 'Priority' ? (isSortReversed ? '▲' : '▼') : ''}
        </button>
        <button onClick={() => handleSortChange('CreationDate')}>
          Sort by the Creation Date {sortOption === 'CreationDate' ? (isSortReversed ? '▲' : '▼') : ''}
        </button>
      </div>

      {showForm && (
        <div className="task-form">
          <input
            name="Name"
            placeholder="Insert the Name for your task"
            value={newTask.Name}
            onChange={handleInputChange}
          />
          {errors.Name && <span className='error'>{errors.Name}</span>}

          <select name="Tags" value={newTask.Tags} onChange={handleInputChange}>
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
          {errors.Tags && <span className='error'>{errors.Tags}</span>}

          <select
            name="Priority"
            value={newTask.Priority}
            onChange={handleInputChange}
          >
            <option value="">Select a Priority level</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          {errors.Priority && <span className='error'>{errors.Priority}</span>}

          <input
            name="StoryPoints"
            placeholder="Pick a Story Point value (1-10)"
            value={newTask.StoryPoints}
            min={1}
            max={10}
            onChange={handleInputChange}
          />
          {errors.StoryPoints && <span className='error'>{errors.StoryPoints}</span>}

          <textarea
            name="Description"
            placeholder="Description"
            value={newTask.Description}
            onChange={handleInputChange}
          />
          {errors.Description && <span className='error'>{errors.Description}</span>}

          <select 
            name="BugStory" 
            value={newTask.BugStory} 
            onChange={handleInputChange}>
              <option value="">Is this task a Story or Bug?</option>
              <option value="story">Story</option>
              <option value="bug">Bug</option>
          </select>
          {errors.BugStory && <span className='error'>{errors.BugStory}</span>}

          <select
            name='AssignedTeamMembers'
            value={newTask.AssignedTeamMembers}
            onChange={handleInputChange}
          >
            <option value="">Assign Team Member</option>
            {teamMembers.map((member) => (
              <option key={member.id} value={member.name}>
                {member.name}
              </option>
            ))};
          </select>
          {errors.AssignedTeamMembers && <span className='error'>{errors.AssignedTeamMembers}</span>}
          
          <button onClick={isEditing ? handleEditSubmit : addNewItem}>
            {isEditing ? 'Update Task' : 'Add Task'}</button>
        </div>
      )}

      {viewMode === 'list' ? (
        <div className="task-list">
          {tasks.length > 0 ? (
            sortTasks(
              tasks.filter(task => {
                return (filterTag === '' || task.Tags === filterTag);
              })
            ).map((task, index) => <Task key={index} task={task} />)
          ) : (
            <p>No tasks available. Add a new task to get started.</p>
          )}

          {tasks.filter(task => {
            return (filterTag === '' || task.Tags === filterTag);
          }).length === 0 && (
            <p>
              {filterTag && `There are no tasks associated with the tag "${filterTag}"`}
            </p>
          )}
        </div>
      ):(
        <div className="khanban-board">
          {tasks.length > 0 ? (
            sortTasks(
              tasks.filter(task => {
                return (filterTag === '' || task.Tags === filterTag);
              })
            ).map((task, index) => <TaskCard key={index} task={task} />)
          ) : (
            <p>No tasks available. Add a new task to get started.</p>
          )}

          {tasks.filter(task => {
            return (filterTag === '' || task.Tags === filterTag);
          }).length === 0 && (
            <p>
              {filterTag && `There are no tasks associated with the tag "${filterTag}"`}
            </p>
          )}
        </div>
      )}
    </div>
  );
};


export default ProductBacklog;