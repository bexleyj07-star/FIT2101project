import React, { useEffect, useState } from 'react';
import { collection, addDoc, doc, deleteDoc, getDocs,getDoc, updateDoc, Timestamp} from 'firebase/firestore'; 
import { db } from '../firebase.js'
import { useNavigate } from 'react-router-dom';
import './Kanban.css';
import { useParams } from 'react-router-dom';
import BurndownChart from './Burndown';


const Kanban = () => {
    const { id } = useParams();
    const [sprint,setSprint] = useState(null);
    const navigate = useNavigate();
    const [showChart, setShowChart] = useState(false);


    // Function to fetch the sprint for which the kanban board should relate to
    const fetchSprint = async(id) => {
        try{
            const sprintDoc = doc(db, 'sprints', id);
            const sprintSnapshot = await getDoc(sprintDoc);
            if (sprintSnapshot.exists()) {
                setSprint(sprintSnapshot.data());
            } else{
                console.error("Sprint can't be found")
            }
        } catch (error) {
            console.error("Error fetching sprint:", error);
        }
    }

    // Ensuring the sprint is fetched on load
    useEffect(() => {
        fetchSprint(id); 
    }, [id]);

    // Funciton to change a task status from 'not started' to 'in progress'
    const startTask = async (taskId) => {
        try {
            await fetchSprint(id);
            const updatedTasks = sprint.sprintTasks.map((task) => {
                if (task.id === taskId) {
                    return { 
                        ...task, 
                        Status: 'in progress'
                    }; 
                }
                return task; 
            });

            const sprintDocRef = doc(db, 'sprints', id);
            await updateDoc(sprintDocRef, {
                sprintTasks: updatedTasks,
            });

            setSprint({ ...sprint, sprintTasks: updatedTasks });
        } catch (error){
            console.log('Cannot update task status', error)
        }
    };

    // Function to change a task status from 'in progress' to 'done'
    const finishTask = async (taskId) => {
        try {
            await fetchSprint(id);
            const updatedTasks = sprint.sprintTasks.map((task) => {
                if (task.id === taskId) {
                  return { ...task, 
                    Status: 'done',
                    DateCompleted: Timestamp.now() 
                    }; 
                }
                return task; 
            });

            const sprintDocRef = doc(db, 'sprints', id);
            await updateDoc(sprintDocRef, {
                sprintTasks: updatedTasks,
            });

            setSprint({ ...sprint, sprintTasks: updatedTasks });
        } catch (error){
            console.log('Cannot update task status', error)
        }
    };

    // function to go back to sprints
    const goBack = () => {
        navigate('/sprints');
    }
    const completeSprint = async () => {
        try {
            const sprintDocRef = doc(db, 'sprints', id);
            await updateDoc(sprintDocRef, {
                sprintCompleted: true,
            });

            // refetch 
            fetchSprint(id)
        } catch (error) {
            console.error("Error finishing sprint: ", error);
        }
        
    }

    const handleShowChart = () => {
        setShowChart(!showChart);
    }

    
    // ensuring that the page doesnt crash if the sprint has not been found yet
    if (!sprint) {
        return <p>Loading sprint...</p>;
    }

    return(
        <div className = "kanban">
            <h1>{sprint.sprintName}</h1>
            <button className='go-back-button' onClick={goBack}>&#8592;</button>
            {!sprint.sprintCompleted && (
                <button className='complete-sprint-button' onClick={completeSprint}>Complete Sprint</button>
            )}
            {sprint.sprintActive || sprint.sprintCompleted ? (
                <button className="show-chart-button" onClick={handleShowChart}>
                    {showChart ? 'Hide Burndown Chart' : 'Show Burndown Chart'}
                </button>
            ) : null}
            
            {showChart && <BurndownChart sprint={sprint} />}

            <div className="kanban-columns">
                <div className="kanban-column">
                    <h3>Not started</h3>
                    {sprint.sprintTasks.map(task => (
                        task.Status === "not started" && (
                            <li key={task.id}>
                                {task.Description} - {task.StoryPoints} points
                                {!sprint.sprintCompleted && (
                                <button className="start-button" onClick={() => startTask(task.id)}>Start</button>
                                )}
                            </li>
                            )
                    ))}
                </div>
                <div className="kanban-column">
                    <h3>In Progress</h3>
                    {sprint.sprintTasks.map(task => (
                        task.Status === "in progress" && (
                            <li key={task.id}>
                                {task.Description} - {task.StoryPoints} points
                                {!sprint.sprintCompleted && (
                                <button className="complete-button" onClick={() => finishTask(task.id)}>Complete</button>
                                )}
                            </li>
                            )
                    ))}
                    
                </div>
                <div className="kanban-column">
                    <h3>Done</h3>
                        {sprint.sprintTasks.map(task => (
                            task.Status === "done" && (
                                <li key={task.id}>
                                    {task.Description} - {task.StoryPoints} points
                                </li>  
                                )
                            )
                        )}
                    
                </div>
            </div>
        </div>
    )
}

export default Kanban;

