import React, { useState, useEffect } from 'react';
import { collection, getDocs, addDoc,deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase'; 

const ProductBacklog = () => {
  const [data, setData] = useState([]);

  // this gets the data from the data base as the page loads
  useEffect(() => {
    const fetchMembers = async () => {
        const taskCollection = collection(db, "available_tasks"); 
        const taskSnapshot = await getDocs(taskCollection);
        const taskList = taskSnapshot.docs.map(doc => ({id: doc.id, ...doc.data()  }));
        console.log(taskList)
        setData(taskList); 
    };
    fetchMembers();
}, []); 


  const [formInput, setFormInput] = useState({
    Description: "",
    BugStory: "story",
    StoryPoints: 1,
    Tags: [],
    Priority: "Medium",
    AssignedTeamMembers: [],
  });

  const [tagOptions, setTagOptions] = useState([]);

  const [teamMemberOptions, setTeamMemberOptions] = useState([]);

  const [viewMode, setViewMode] = useState("list");
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormInput({ ...formInput, [name]: value });
  };

  const handleCheckboxChange = (e, type) => {
    const { value, checked } = e.target;
    const updatedValues = checked
      ? [...formInput[type], value] // Add to the array if checked
      : formInput[type].filter((item) => item !== value); // Remove if unchecked
    
    setFormInput({ ...formInput, [type]: updatedValues }); // Update state
  };

  //adds a new item to the data base 
  const addNewItem = async () => {
    const newItem = {
      Description: formInput.Description,
      BugStory: formInput.BugStory,
      StoryPoints: formInput.StoryPoints,
      Tags: formInput.Tags,
      Priority: formInput.Priority,
      AssignedTeamMembers: formInput.AssignedTeamMembers,
      Status: "Not Started", 
    };
    // adds item
    const docRef = await addDoc(collection(db, "available_tasks"), newItem);

    setData([...data, { id: docRef.id, ...newItem }]);
    setFormInput({  // Reset form after submission
      Description: "",
      BugStory: "story",
      StoryPoints: 1,
      Tags: [],
      Priority: "Medium",
      AssignedTeamMembers: [],
    });
  };


    const isFormValid = () => {
        return Object.values(formInput).every(value => value !== "") &&
        formInput.Description !== "" && 
        formInput.Tags.length > 0 &&
        formInput.AssignedTeamMembers.length > 0;
    };  

    const addTagOption = () => {
      const newTag = prompt("Enter a new tag:");
      if (newTag && !tagOptions.includes(newTag)) {
        setTagOptions([...tagOptions, newTag]);
      }
    };

    const addTeamMemberOption = () => {
      const newTeamMember = prompt("Enter a new team member: *temporary*")
      if (newTeamMember && !teamMemberOptions.includes(newTeamMember)) {
        setTeamMemberOptions([...teamMemberOptions,newTeamMember])
      }
    };

    const handleStatusChange = (id, newStatus) => {
      setData(data.map(item => (
        item.id === id ? {...item, Status: newStatus} : item
      )));
    };

    const toggleViewMode = () => {
      setViewMode(viewMode === 'list' ? 'card' : 'list');
    };

    //handels delete by taking
    const handelDelete = async (taskId) => {
      await deleteDoc(doc(db, "available_tasks", taskId));
      setData(data.filter(item => item.id !== taskId));
    };
    // to check if data is not done
    const [editTaskId, setEditTaskId] = useState(null);
    const [isEditing, setIsEditing] = useState(false);

  
    const handelEdit = (task) => {
      setFormInput({
        Description: task.Description,
        BugStory: task.BugStory,
        StoryPoints: task.StoryPoints,
        Tags: task.Tags,
        Priority: task.Priority,
        AssignedTeamMembers: task.AssignedTeamMembers,
        Status: task.Status,
      });

      // sets task in to editing mode
      setEditTaskId(task.id); 
      setIsEditing(true); 
    };


    const handleEditSubmit = async () => {
      if (!editTaskId) {
        console.log("No task ID specified for editing.");
        return;
      }
      const updatedTask = {
        Description: formInput.Description,
        BugStory: formInput.BugStory,
        StoryPoints: formInput.StoryPoints,
        Tags: formInput.Tags,
        Priority: formInput.Priority,
        AssignedTeamMembers: formInput.AssignedTeamMembers,
      };
    
        const docRef = doc(db, "available_tasks", editTaskId);
        await updateDoc(docRef, updatedTask);

        setData(data.map(item => (item.id === editTaskId ? { id: editTaskId, ...updatedTask } : item)));
        setFormInput({
          Description: "",
          BugStory: "story",
          StoryPoints: 1,
          Tags: [],
          Priority: "Medium",
          AssignedTeamMembers: [],
        });
        setIsEditing(false); 
        setEditTaskId(null); 
      
    };
  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>ProductBacklog</h2>
      
      <div style={styles.formContainer}>
        <input 
          type="text" 
          name="Description" 
          placeholder="Description" 
          value={formInput.Description}
          onChange={handleInputChange}
          style={styles.input}
        />

        <select 
          name="BugStory" 
          value={formInput.BugStory}
          onChange={handleInputChange}
          style={styles.select}
        >
          <option value="story">Story</option>
          <option value="bug">Bug</option>
        </select>
        
        <input 
          type="number" 
          name="StoryPoints" 
          min="1" 
          max="10" 
          value={formInput.StoryPoints}
          onChange={handleInputChange}
          style={styles.input}
        />

        <div style={styles.checkboxGroup}>
          <label>Tags:</label>
          {tagOptions.map((tag, index) => (
            <div key={index}>
              <input 
                type="checkbox" 
                value={tag} 
                checked={formInput.Tags.includes(tag)}
                onChange={(e) => handleCheckboxChange(e, "Tags")}
              />
              <label>{tag}</label>
            </div>
          ))}
        </div>

        <select 
          name="Priority" 
          value={formInput.Priority}
          onChange={handleInputChange}
          style={styles.select}
        >
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <div style={styles.checkboxGroup}>
          <label>Assigned Team Members:</label>
          {teamMemberOptions.map((member, index) => (
            <div key={index}>
              <input 
                type="checkbox" 
                value={member} 
                checked={formInput.AssignedTeamMembers.includes(member)}
                onChange={(e) => handleCheckboxChange(e, "AssignedTeamMembers")}
              />
              <label>{member}</label>
            </div>
          ))}
        </div>   
      </div>
          
      <div style={styles.buttonContainer}>
        <button 
          style={styles.button} 
          onClick={isEditing ? handleEditSubmit : addNewItem}
          disabled={!isFormValid()} 
        >
          {isEditing ? "Update Task" : "Add New Item"}
        </button>

        <button
          style={styles.button}
          onClick={addTagOption}
          > 
          Add Tag
        </button>

        <button 
          style={styles.button} 
          onClick={addTeamMemberOption}
        >
          Add Team Member
        </button>
        
    
        <button 
          style={styles.button}
          onClick={toggleViewMode}> 
          Switch to {viewMode === 'list' ? 'Card View' : 'List View'}
       </button>
   
      </div>
      {viewMode === 'list'? (
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>Description</th>
              <th style={styles.th}>Bug / story</th>
              <th style={styles.th}>Story points</th>
              <th style={styles.th}>Tags</th>
              <th style={styles.th}>Priority</th>
              <th style={styles.th}>Assigned team members</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}></th>
            </tr>
          </thead>

          <tbody>
            {data.map((item) => (
              <tr key={item.id}>
                <td style={styles.td}>{item.Description}</td>
                <td style={styles.td}>{item.BugStory}</td>
                <td style={styles.td}>{item.StoryPoints}</td>
                <td style={styles.td}>{item.Tags.join(", ")}</td>
                <td style={styles.td}>{item.Priority}</td>
                <td style={styles.td}>{item.AssignedTeamMembers.join(", ")}</td>
                <td style={styles.td}>
                  <select
                    value = {item.Status}
                    onChange = {(e) => handleStatusChange(item.id, e.target.value)}
                    style={styles.select}
                  >
                  <option value="pending">Pending</option>
                  <option value="in progress">In Progress</option>
                  <option value="done">Done</option>
                  </select>
                </td>
                <td>
                  <button onClick={() => handelEdit(item)}>Edit</button>
                  <button onClick={() => handelDelete(item)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div style={styles.kanbanBoard}>
            <h3></h3>
            {data.map(item => (
              <div key={item.id} style={styles.card}>
                <div style={styles.cardButtons}>
                  <button onClick={() => handelEdit(item)}>Edit</button>
                  <button onClick={() => handelDelete(item)}>Delete</button>
                  </div>
                <h4>{item.Description}</h4>
                <p>Bug/Story: {item.BugStory}</p>
                <p>Story Points: {item.StoryPoints}</p>
                <p>Tags: {item.Tags.join(', ')}</p>
                <p>Team: {item.AssignedTeamMembers.join(', ')}</p>
                <p>Priority: {item.Priority}</p>
              </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '20px',
  },

  heading: {
    marginBottom: '20px',
  },

  formContainer: {
    marginBottom: '20px',
    display: 'flex',
    gap: '10px',
  },

  buttonContainer: {
    marginBottom: '20px',
    display: 'flex',
    gap: '10px',
  },

  input: {
    padding: '8px',
    border: '1px solid #ddd',
    borderRadius: '4px',
  },

  select: {
    padding: '8px',
    border: '1px solid #ddd',
    borderRadius: '4px',
  },

  multiSelect: {
    padding: '8px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    height: '100px',
    width: '150px',
  },

  button: {
    padding: '10px 20px',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  },

  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },

  th: {
    border: '1px solid #ddd',
    padding: '8px',
    backgroundColor: '#f2f2f2',
    textAlign: 'left',
  },

  td: {
    border: '1px solid #ddd',
    padding: '8px',
  },

  kanbanBoard: {
    display: 'flex',
    gap: '10px',
  },
  
  card: {
    backgroundColor: '#fff',
    padding: '10px',
    margin: '10px 0',
    border: '3px solid #ddd',
    borderRadius: '4px',
    boxShadow: '0px 0px 5px rgba(0, 0, 0, 0.1)',
    position: 'relative',
  },

  cardActions: {
    display: 'flex',
    justifyContent: 'space-between',
  },

  editButton: {
    backgroundColor: 'green',
    color: 'white',
    border: 'none',
    cursor: 'pointer',
  },

  deleteButton: {
    backgroundColor: 'red',
    color: 'white',
    border: 'none',
    cursor: 'pointer',
  },
  
};
export default ProductBacklog;
