import React, { useEffect, useState } from 'react';
import { collection, addDoc, doc, deleteDoc, getDocs,getDoc, updateDoc, Timestamp} from 'firebase/firestore'; 
import { db } from '../firebase.js'
import { useNavigate } from 'react-router-dom';
import './Kanban.css';
import { useParams } from 'react-router-dom';
import BurndownChart from './Burndown';
import TaskInfo from './TaskInfo.js';


const Kanban = () => {
    const { id } = useParams();
    const [sprint,setSprint] = useState(null);
    const [teamMembers,setTeamMembers] = useState([]);
    const navigate = useNavigate();
    const [showChart, setShowChart] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentTask, setCurrentTask] = useState(null);
    const [hoursInput, setHoursInput] = useState({});


    // Function to fetch the sprint for which the kanban board should relate to
    const fetchSprint = async(id) => {
        console.log(`Fetched sprint with id ${id}`)
        try{
            const sprintDoc = doc(db, 'sprints', id);
            const sprintSnapshot = await getDoc(sprintDoc);
            if (sprintSnapshot.exists()) {
                const sprintData = sprintSnapshot.data();
                setSprint(sprintData); // Update local state with the fetched sprint data
            } else{
                console.error("Sprint can't be found")
            }
        } catch (error) {
            console.error("Error fetching sprint:", error);
        }
    }

    const fetchTeamMembers = async() => {
        const teamMembersCollectionRef = collection(db, 'team_members');
        const teamMembersSnapshot = await getDocs(teamMembersCollectionRef);
        const teamMembersData = teamMembersSnapshot.docs.map(doc => ({
            docId: doc.id,  
            ...doc.data()  
        }));
        setTeamMembers(teamMembersData)
    }

    // Ensuring the sprint is fetched on load
    useEffect(() => {
        fetchSprint(id); 
        console.log("fetching")
        fetchTeamMembers();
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

    // Function to handle whether the burndown is showing
    const handleShowChart = () => {
        setShowChart(!showChart);
    }

    // Function to handle when the hours input is changed
    const handleHoursChange = (taskId, value) => {
        const numericValue = value === '' ? null : Number(value); 
        // Update the hours input for the specific task
        setHoursInput(prevState => ({
            ...prevState,
            [taskId]: numericValue, 
        }));
    };

    // Function to add hour logs to a task
    const logHours = async (taskId) => {
        console.log('logHours called for taskId:', taskId);
        try {
            // Fetch the latest data directly from Firestore
            const sprintDocRef = doc(db, 'sprints', id);
            const sprintSnapshot = await getDoc(sprintDocRef);
            
            if (!sprintSnapshot.exists()) {
                console.log('Sprint document does not exist');
                return;
            }
    
            const currentSprint = sprintSnapshot.data();
            const hoursLogged = hoursInput[taskId];

            // updating the tasks
            const updatedTasks = currentSprint.sprintTasks.map(task => {
                if (task.id === taskId) {
                    const taskLog = {
                        hours: hoursLogged, 
                        date: new Date().toISOString(), 
                        user: task.AssignedTeamMembers 
                    };
                    const newTaskLogs = task.taskLogs ? [...task.taskLogs] : [];
                    newTaskLogs.push(taskLog);
    
                    return {
                        ...task,
                        taskLogs: newTaskLogs
                    };
                }
                return task;
            });
    
            // updating Firestore with the new task list
            await updateDoc(sprintDocRef, {
                sprintTasks: updatedTasks,
            });
    
            // refreshing local state with the latest data from Firestore
            const updatedSprintSnapshot = await getDoc(sprintDocRef);
            setSprint(updatedSprintSnapshot.data());
    
        } catch (error) {
            console.log('Cannot log hours', error);
        }
    
        setHoursInput(prevState => ({
            ...prevState,
            [taskId]: null
        }));
    };



    const assignMember = async (taskId, memberDocId) => {
        try {
            await fetchSprint(id);  
    
            // Fetch the team member's document from Firestore using the document ID
            const memberDocRef = doc(db, 'team_members', memberDocId);
            const memberSnapshot = await getDoc(memberDocRef);
    
            if (!memberSnapshot.exists()) {
                console.log(`Team member document with ID ${memberDocId} not found`);
                return;
            }
    
            const selectedMember = memberSnapshot.data();  // Get the data from the document

            const currentDate = new Date();
            const strDate = currentDate.toLocaleDateString();
    
            // Update the task with the selected member's name
            const updatedTasks = sprint.sprintTasks.map(task => {
                if (task.id === taskId) {
                    const memberHisory=task.MemberHistory
                    ? [...task.memberHistory, { name: selectedMember.name, date: strDate }]
                    : [{ name: selectedMember.name, date: strDate }];                    
                    return { ...task, AssignedTeamMembers: selectedMember.name
                        , MemberHistory: memberHisory };
                      // Update 'AssignedTeamMembers' with the member's name
                }
                return task;
            });
    
            // Reference to the sprint document in Firestore
            const sprintDocRef = doc(db, 'sprints', id);
            
            // Update Firestore with the new task list
            await updateDoc(sprintDocRef, {
                sprintTasks: updatedTasks,
            });

            fetchSprint(id);

        } catch (error) {
            console.log('Cannot assign team member', error);
        }

    }

    const handleTaskClick = (task) => {
        setCurrentTask(task); // Set the clicked task
        setIsModalOpen(true); // Open the modal
    };

    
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
                            <li>
                                <span className="task-list-item"
                                onClick={() => handleTaskClick(task)}
                                >
                                {task.Name} - {task.StoryPoints} points
                                </span> 
                                {!sprint.sprintCompleted && (
                                    <select className = "team-select" onChange={(event) => assignMember(task.id, event.target.value)}>
                                    <option value="">{task.AssignedTeamMembers}</option>
                                    {teamMembers.map(member => (
                                        member.name !== task.AssignedTeamMembers ? (
                                            <option key={member.docId} value={member.docId}>
                                                {member.name}
                                            </option>
                                        ) : null
                                ))}
                                </select>
                                )}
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
                                <span className="task-list-item-middle"
                                onClick={() => handleTaskClick(task)}
                                >
                                {task.Name} - {task.StoryPoints} points
                                </span>

                                {!sprint.sprintCompleted && (
                                <div>
                                    <input className="hours-input"
                                        type="number"
                                        value={hoursInput[task.id] || ''}
                                        onChange={(e) => handleHoursChange(task.id, e.target.value)}
                                        placeholder="Hours"
                                    />
                                    <button className="log-button" onClick={() => logHours(task.id)}>Log</button>
                                    <button className="complete-button" onClick={() => finishTask(task.id)}>Complete</button>
                                </div>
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
                                    <span className="task-list-item"
                                    onClick={() => handleTaskClick(task)}
                                    >
                                    {task.Name} - {task.StoryPoints} points
                                    </span>
                                </li>  
                                )
                            )
                        )}
                    
                </div>
            </div>
            {isModalOpen && (
                    <TaskInfo
                        task={currentTask}
                        onClose={() => setIsModalOpen(false)} 
                    />
                )}
        </div>
    )
}

export default Kanban;