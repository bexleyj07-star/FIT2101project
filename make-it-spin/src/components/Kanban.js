import React, { useEffect, useState } from 'react';
import { collection, addDoc, doc, deleteDoc, getDocs,getDoc, updateDoc} from 'firebase/firestore'; 
import { db } from '../firebase.js'
import { useNavigate } from 'react-router-dom';
import './Kanban.css';
import { useParams } from 'react-router-dom';


const Kanban = () => {
    const { id } = useParams();
    const [sprint,setSprint] = useState(null);
    console.log(id);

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

    useEffect(() => {
        fetchSprint(id); // Call fetchSprint directly
    }, [id]);

    const startTask = async (taskId) => {
        try {
            await fetchSprint(id);
            const updatedTasks = sprint.sprintTasks.map((task) => {
                if (task.id === taskId) {
                  return { ...task, status: 'in progress' }; 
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

    const finishTask = async (taskId) => {
        try {
            await fetchSprint(id);
            const updatedTasks = sprint.sprintTasks.map((task) => {
                if (task.id === taskId) {
                  return { ...task, status: 'done' }; 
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

    

    if (!sprint) {
        return <p>Loading sprint...</p>;
    }

    return(
        <div className = "kanban">
            <div className="kanban-columns">
                <div className="kanban-column">
                    <h3>Not started</h3>
                    {sprint.sprintTasks.map(task => (
                        task.status === "not started" && (
                            <li key={task.id}>
                                {task.description}
                                <button className="start-button" onClick={() => startTask(task.id)}>Start</button>
                            </li>
                            )
                    ))}
                </div>
                <div className="kanban-column">
                    <h3>In Progress</h3>
                    {sprint.sprintTasks.map(task => (
                        task.status === "in progress" && (
                            <li key={task.id}>
                                {task.description}
                                <button className="complete-button" onClick={() => finishTask(task.id)}>Complete</button>
                            </li>
                            )
                    ))}
                    
                </div>
                <div className="kanban-column">
                    <h3>Done</h3>
                        {sprint.sprintTasks.map(task => (
                            task.status === "done" && (
                                <li key={task.id}>
                                    {task.description}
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

