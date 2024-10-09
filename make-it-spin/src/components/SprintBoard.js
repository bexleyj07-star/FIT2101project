import React, { useEffect, useState } from 'react';
import { collection, addDoc, doc, deleteDoc, getDocs, updateDoc} from 'firebase/firestore'; 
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


// Function that handles all functionality to do with sprints
const Sprint = () => {
    const [sprints,setSprints] = useState([]);
    const [sprintName, setName] = useState("");
    const [sprintStart, setStart] = useState("");
    const [sprintEnd, setEnd] = useState("");
    const [sprintTasks, setSprintTasks] = useState(null);
    const [sprintActive, setSprintActive] = useState(false)
    const [isListView, setIsListView] = useState(true);
    const navigate = useNavigate();
    const param = useParams();

    // function to show sprint items when in list view 
    const SprintListItem = ({ sprint, onDelete, onView, onChange}) => {
        const [isModalOpen, setIsModalOpen] = useState(false);
        return (
            <div className="sprint-item">
                <div className="sprint-details">
                    <h3 className="sprint-name">{sprint.name}</h3>
                    <p className="sprint-date">{formatDate(sprint.startDate)}</p>
                    <p className="sprint-date">{formatDate(sprint.endDate)}</p>
                </div>
                <div className="sprint-buttons">
                    {sprint.sprintActive || sprint.sprintCompleted ? (
                      <button className="view-button" onClick={() => onView(sprint.id)}>View Sprint</button>
                    ) : null}
                    {!sprint.sprintActive && (
                        <button className="add-tasks-button" onClick={() => setIsModalOpen(true)}>Add Tasks</button>
                    )}
                    {!sprint.sprintActive || sprint.sprintCompleted ? (
                        <button className="start-sprint-button-list" onClick={() => onChange(sprint.id)}>Start Sprint</button>
                    ) : null}
                    <button className="delete-button" onClick={() => onDelete(sprint.id)}>Delete</button>
                </div>
                {/* Checking if the modal is set to open, if so, display it */}
                {isModalOpen && (
                    <TaskModal
                        sprint={sprint}
                        onClose={() => setIsModalOpen(false)} 
                    />
                )}
            </div>
        );
    };

    // function to show sprint items when in card view, works the same way as the list item, but different CSS styling
    const SprintCardItem = ({ sprint, onDelete, onView, onChange}) => {
        const [isModalOpen, setIsModalOpen] = useState(false);
        return(
            <div className="sprint-card">
              <h3 className="sprint-name">{sprint.name}</h3>
              <p className="sprint-date">{formatDate(sprint.startDate)}</p> 
              <p className="sprint-date">{formatDate(sprint.endDate)}</p>
              {sprint.sprintActive || sprint.sprintCompleted ? (
                <button className = "view-button-card" onClick={() => onView(sprint.id)}>View Sprint</button>
              ) : null}

              {!sprint.sprintActive && (
                <button className="add-tasks-button-card" onClick={() => setIsModalOpen(true)}>Add Tasks</button>
              )}
              {!sprint.sprintActive && (
                <button className="start-sprint-button-card" onClick={() => onChange(sprint.id)}>Activate Sprint</button>
              )}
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

    // showing the sprints in list view 
    const ListView = ({ sprints, onDelete, onView, onChange }) => (
        <div className="list-view">
          {sprints.slice().reverse().map(sprint => (
            <SprintListItem key={sprint.id} sprint={sprint} onDelete={onDelete} onView={() => onView(sprint.id)} onChange={onChange} />
          ))}
        </div>
    );

    // showing the sprints in card view
    const CardView = ({ sprints, onDelete, onView, onChange }) => (
        <div className="card-view">
          {sprints.slice().reverse().map(sprint => (
            <div key={sprint.id} className="sprint-card">
                <SprintCardItem key={sprint.id} sprint={sprint} onDelete={onDelete} onView={() => onView(sprint.id)} onChange={onChange} />
            </div>
          ))}
        </div>
    );

    // function to toggle between list and card view 
    const ToggleView = () => {
        setIsListView(prevState => !prevState); // toggling the view
    }
      
    const viewSprint = (id) => {
        console.log("Navigating to sprint with id:", id); // Making sure it is working
        navigate(`/kanban/${id}`); // Navigates to the kanban board for this specific sprint
    };

    const startSprint = async (sprintId) => {
        try {
            // Get a reference to the relevant sprint
            const sprintRef = doc(db, "sprints", sprintId); 
            
            // Update the sprintActive field to true
            await updateDoc(sprintRef, {
                sprintActive: true
            });

            // fetch the sprints again
            fetchSprints();
    
            console.log(`Sprint ${sprintId} has been started successfully!`);
        } catch (error) {
            console.error("Error starting sprint: ", error);
        }
    }


    const addSprint = async () => {
        const today = new Date();
        const sprintStartDate = new Date(sprintStart);
        const sprintEndDate = new Date(sprintEnd);
        
        // Ensure sprintStart and sprintEnd are valid dates (end must be after start and both must be in the future)
        if (sprintStartDate > today && sprintEndDate > today && sprintEndDate > sprintStartDate) {
            try {
                // adding to document to the firestore 
                const sprintRef = await addDoc(collection(db, "sprints"), {
                    sprintName: sprintName,
                    sprintStart: sprintStart,
                    sprintEnd: sprintEnd,
                    sprintTasks: [], // empty tasks list initally
                    sprintActive: false,
                    sprintCompleted: false
                });
    
                // updating local storage with sprints
                setSprints(prevSprints => [
                    ...prevSprints,
                    {
                        id: sprintRef.id,
                        name: sprintName,
                        startDate: sprintStart,
                        endDate: sprintEnd,
                        sprintTasks: [],
                        sprintActive: false,
                        sprintCompleted: false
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
            const sprintRef = doc(db, "sprints", sprintId); // gets a reference to the relevant sprint
            
            await deleteDoc(sprintRef); // deletes the document 
            
            setSprints(prevSprints => prevSprints.filter(sprint => sprint.id !== sprintId)); // this removes the sprint from local storage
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
              sprintActive: doc.data().sprintActive,
              sprintCompleted: doc.data().sprintCompleted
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
                <ListView sprints={sprints} onDelete={deleteSprint} onView={viewSprint} onChange={startSprint} />
            ) : (
                <CardView sprints={sprints} onDelete={deleteSprint} onView={viewSprint} onChange={startSprint} />
            )}
        </div>
    )
}

export default Sprint;
