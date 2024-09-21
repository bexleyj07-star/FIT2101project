import React, { useEffect, useState } from 'react';
import { collection, addDoc, doc, deleteDoc, getDocs } from 'firebase/firestore'; 
import { db } from '../firebase.js'
import { useNavigate } from 'react-router-dom';
import './TestPage.css';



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

const Sprint = () => {
    const [sprints,setSprints] = useState([]);
    const [sprintName, setName] = useState("");
    const [sprintStart, setStart] = useState("");
    const [sprintEnd, setEnd] = useState("");
    const navigate = useNavigate()
      
    const viewSprint = (id) => {
        navigate('/sprintitem');
    };

    const addSprint = async () => {
        try {
            const sprintRef = await addDoc(collection(db, "sprints"), {
                sprintName: sprintName,
                sprintStart: sprintStart,
                sprintEnd: sprintEnd,
            });
        

            // Updating local storage with sprints
            setSprints(prevSprints => [
                ...prevSprints,
                {
                id: sprintRef.id,
                name: sprintName,
                startDate: sprintStart,
                endDate: sprintEnd,
                }
            ]);
            
            // Clearing the inputs
            setName('');
            setStart('');
            setEnd('');
        } catch (e) {
            console.error("Error adding document: ", e);
        }
    };
    // function to delete sprints. Deletes from database.
    const deleteSprint = async (sprintId) => {
        try{
            const sprintRef = doc(db, "sprints", sprintId);
            
            await deleteDoc(sprintRef); // deletes the document 
            
            setSprints(prevSprints => prevSprints.filter(sprint => sprint.id !== sprintId)); // this removes the sprint
        } catch (e) {
            console.error("Error deleting document: ", e);
        }
    };
    // fetches the sprints to display them
    const fetchSprints = async () => {
        try {
            const sprintsSnapshot = await getDocs(collection(db, 'sprints')); // gets sprints
            // assigning all the sprints in the database to the sprints array
            const sprintsList = sprintsSnapshot.docs.map(doc => ({
              id: doc.id,
              sprintID: doc.data().sprintID,
              name: doc.data().sprintName,
              startDate: doc.data().sprintStart,
              endDate: doc.data().sprintEnd,
            }));
            setSprints(sprintsList);
          } catch (error) {
            console.error('Error fetching sprints:', error);
          }
    };
      
    // makes sure that the sprints appear when the page is loaded
    useEffect(() => {
        fetchSprints();
    }, []); 
    

    return (
        <div className="sprint-board">
            <div className="controls">
                <h2>Add Sprint</h2> 
                <input 
                    type="text" 
                    placeholder="Sprint name" 
                    value={sprintName} 
                    onChange={(e) => setName(e.target.value)} 
                />
                <br></br>
                <label for="start-date">Start date: </label>
                <input 
                type="date" 
                value={sprintStart} 
                id = "start-date"
                onChange={(e) => setStart(e.target.value)} 
                />
                <label for="end-date">End date: </label>
                <input 
                    type="date" 
                    value={sprintEnd} 
                    id = "end-date"
                    onChange={(e) => setEnd(e.target.value)} 
                />
                <br></br>
                <button className="add-button" onClick={addSprint}>Add Sprint</button>
            </div>

            <h2>Sprints</h2>
            <ListView sprints={sprints} onDelete={deleteSprint} onView={viewSprint} />
        </div>
    )
}

export default Sprint;
