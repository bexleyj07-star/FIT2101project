import React, { useEffect, useState } from 'react';
import { collection, addDoc, doc, deleteDoc, getDocs } from 'firebase/firestore'; 
import { db } from '../firebase.js'
import { useNavigate } from 'react-router-dom';
import './SprintBoard.css';
import { useParams } from 'react-router-dom';
import TaskModal from './TaskModal';




// Function to format date from YYYY-MM-DD to MM/DD/YYYY
const formatDate = (dateString) => {
    const date = new Date(dateString);
    const month = date.getMonth() + 1; // Months are zero-based
    const day = date.getDate();
    const year = date.getFullYear();
    return `${day < 10 ? '0' + day : day}/${month < 10 ? '0' + month : month}/${year}`;
};



const Sprint = () => {
    const [sprints,setSprints] = useState([]);
    const [sprintName, setName] = useState("");
    const [sprintStart, setStart] = useState("");
    const [sprintEnd, setEnd] = useState("");
    const [sprintTasks, setSprintTasks] = useState(null);
    const [isListView, setIsListView] = useState(true);
    const navigate = useNavigate();
    const param = useParams();

    const SprintListItem = ({ sprint, onDelete, onView, onChange}) => {
        const [isModalOpen, setIsModalOpen] = useState(false);
        return(
          <div className="sprint-item">
            <h3 className="sprint-name">{sprint.name}</h3>
            <p className="sprint-date">{formatDate(sprint.startDate)}</p> 
            <p className="sprint-date">{formatDate(sprint.endDate)}</p>
            <button className = "view-button" onClick={() => onView(sprint.id)}>View Sprint</button>
            <button className="add-tasks-button" onClick={() => setIsModalOpen(true)}>Add Tasks</button>
            <button className="delete-button" onClick={() => onDelete(sprint.id)}>Delete</button>
            {isModalOpen && (
                <TaskModal
                sprint={sprint}
                onClose={() => setIsModalOpen(false)}
                />
            )}
          </div>
        );
    };

    const SprintCardItem = ({ sprint, onDelete, onView, onChange}) => {
        const [isModalOpen, setIsModalOpen] = useState(false);
        return(
            <div className="sprint-card">
              <h3 className="sprint-name">{sprint.name}</h3>
              <p className="sprint-date">{formatDate(sprint.startDate)}</p> 
              <p className="sprint-date">{formatDate(sprint.endDate)}</p>
              <button className = "view-button-card" onClick={() => onView(sprint.id)}>View Sprint</button>
              <button className="add-tasks-button-card" onClick={() => setIsModalOpen(true)}>Add Tasks</button>
              <button className="delete-button-card" onClick={() => onDelete(sprint.id)}>Delete</button>
              {isModalOpen && (
                  <TaskModal
                  sprint={sprint}
                  onClose={() => setIsModalOpen(false)}
                  />
              )}
            </div>
          );
    }; 

      
    const ListView = ({ sprints, onDelete, onView, onChange }) => (
        <div className="list-view">
          {sprints.slice().reverse().map(sprint => (
            <SprintListItem key={sprint.id} sprint={sprint} onDelete={onDelete} onView={() => onView(sprint.id)} onChange={onChange} />
          ))}
        </div>
    );

    const CardView = ({ sprints, onDelete, onView, onChange }) => (
        <div className="card-view">
          {sprints.slice().reverse().map(sprint => (
            <div key={sprint.id} className="sprint-card">
                <SprintCardItem key={sprint.id} sprint={sprint} onDelete={onDelete} onView={() => onView(sprint.id)} onChange={onChange} />
            </div>
          ))}
        </div>
    );

    const ToggleView = () => {
        setIsListView(prevState => !prevState);
    }
      
    const viewSprint = (id) => {
        console.log("Navigating to sprint with id:", id);
        navigate(`/kanban/${id}`);
    };

    const addSprint = async () => {
        const today = new Date();
        const sprintStartDate = new Date(sprintStart);
        const sprintEndDate = new Date(sprintEnd);
        
        // Ensure sprintStart and sprintEnd are valid dates
        if (sprintStartDate > today && sprintEndDate > today && sprintEndDate > sprintStartDate) {
            try {
                const sprintRef = await addDoc(collection(db, "sprints"), {
                    sprintName: sprintName,
                    sprintStart: sprintStart,
                    sprintEnd: sprintEnd,
                    sprintTasks: [],
                });
    
                // Updating local storage with sprints
                setSprints(prevSprints => [
                    ...prevSprints,
                    {
                        id: sprintRef.id,
                        name: sprintName,
                        startDate: sprintStart,
                        endDate: sprintEnd,
                        sprintTasks: [],
                    }
                ]);
                
                // Clearing the inputs
                setName('');
                setStart('');
                setEnd('');
            } catch (e) {
                console.error("Error adding document: ", e);
            }
        } else {
            alert("Enter a valid date");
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
                <h1>Sprint Manager</h1>
                <label for="sprint-name">Sprint Name</label> 
                <input 
                    type="text" 
                    placeholder="e.g. Sprint 1" 
                    value={sprintName} 
                    id = "sprint-name"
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
            <button className="switch-button" onClick={ToggleView}> Switch view </button>
            {isListView ? (
                <ListView sprints={sprints} onDelete={deleteSprint} onView={viewSprint} />
            ) : (
                <CardView sprints={sprints} onDelete={deleteSprint} onView={viewSprint} />
            )}
        </div>
    )
}

export default Sprint;
