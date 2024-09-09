import React, { useState } from 'react';

const ProductBacklog = () => {
  const [data, setData] = useState([
    { id: 1, Description: "something", BugStory: "story", StoryPoints: 7, Tags: ["good"], Priority: "Medium", AssignedTeamMembers: ["jim", "bob"], Status: "in progress" },
    { id: 2, Description: "something else", BugStory: "Bug", StoryPoints: 5, Tags: ["bad"], Priority: "High", AssignedTeamMembers: ["frank", "emile"], Status: "done" },
  ]);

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

  const addNewItem = () => {
    const newItem = {
      id: data.length + 1,
      ...formInput,
      Status: "Not Started",  // Default status for new items
    };
    setData([...data, newItem]);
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
        item.id == id ? {...item, Status: newStatus} : item
      )));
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
          onClick={addNewItem}
          disabled={!isFormValid()} 
        >
          Add New Item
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
      </div>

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
          </tr>
        </thead>

        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td style={styles.td}>{item.id}</td>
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
            </tr>
          ))}
        </tbody>
      </table>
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
};

export default ProductBacklog;
