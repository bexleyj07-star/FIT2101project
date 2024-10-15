import { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import { differenceInDays, addDays, format } from 'date-fns';
import { Chart, registerables } from 'chart.js';
import './Burndown.css'
Chart.register(...registerables);

const Burndown = ({ sprint }) => {
    const [taskData, setTaskData] = useState(null);

    useEffect(() => {
        if (sprint) {
            generateBurndownData(sprint);
        }
    }, [sprint]);

    // Function that generates the data to be displayed on the burndown chart
    const generateBurndownData = (sprint) => {   
        const sprintTasks = sprint.sprintTasks;
        const sprintStart = sprint.sprintStart;
        const sprintEnd = sprint.sprintEnd;

        const startDate = new Date(sprintStart); // convert to date object
        const endDate = new Date(sprintEnd); // convert to date object

        // for verification
        console.log(startDate)
        console.log(endDate)

        const totalDays = differenceInDays(endDate, startDate) + 1; // total number of days that the sprint is going for
        const tasksRemainingPerDay = new Array(totalDays).fill(sprintTasks.length); // fills up each element with the number of tasks

        const completedTasks = sprintTasks
            // filtering tasks to just have the completed ones
            .filter(task => task.Status === 'done' && task.DateCompleted)

            // sorting by the date that the tasks were completed
            .sort((a, b) => {
                const dateA = new Date(a.DateCompleted); 
                const dateB = new Date(b.DateCompleted);
                return dateA - dateB; 
            });
        
        completedTasks.forEach(task => {
            // getting the seconds for the date
            const seconds = task.DateCompleted.seconds;
            const completionDate = new Date(seconds*1000); 
            const daysFromStart = differenceInDays(completionDate, startDate); // days after start that the task was completed

            for (let i = daysFromStart; i < totalDays; i++) {
                tasksRemainingPerDay[i]--;
            }
        });

        const labels = [];
        for (let i = 0; i < totalDays; i++) {
            const currentDate = addDays(startDate, i);
            labels.push(format(currentDate, 'dd/MM/yyyy'));
        }

        // Create an array to hold recommended trajectory data for each day
        const increment = sprintTasks.length/(totalDays-1)
        const recommendedTrajectory = new Array(totalDays).fill(0);

        var remainingTasks = sprintTasks.length

        for (let i = 0; i < totalDays; i++) {
            recommendedTrajectory[i] = remainingTasks;
            remainingTasks -= increment;  // Decrease the tasks by the increment
        }
      

        

        const data = {
            labels,
            datasets: [
                {
                    label: 'Tasks Remaining',
                    data: tasksRemainingPerDay,
                    fill: false,
                   
                },
                {
                    label: 'Recommended Trajectory',
                    data: recommendedTrajectory,
                    fill: false,
                    tension: 0.1, 
                }
            ],
        };

        setTaskData(data); 
    };


    return (
        <div className ="table">
            {taskData ? (
                <Line
                    key={JSON.stringify(taskData)}
                    data={taskData}
                    options={{
                        scales: {
                            x: {
                                title: {
                                    display: true,
                                    text: 'Time (Days)',
                                },
                            },
                            y: {
                                title: {
                                    display: true,
                                    text: 'Tasks Remaining',
                                },
                                beginAtZero: true,
                            },
                        },
                    }}
                />
            ) : (
                <p>Loading burndown chart...</p>
            )}
        </div>
    );
};

export default Burndown;