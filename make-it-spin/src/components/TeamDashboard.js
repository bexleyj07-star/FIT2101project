import React, { useState } from 'react';
import TeamDashboardMain from './TeamDashboardMain';

// page containing the prompt to enter the date range
function TeamDashboard() {
    return(
        <div>
            <EnterDateRange/>
        </div>
    );
}

// modal component
function Modal() {
    // constant for state of modal window
    const [open,setOpen] = useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    return(
        <div>
             
        </div>
    )
}

// function for date input
function EnterDateRange() {
    // set state of submitted using function setSubmitted
    const [submitted, setSubmitted] = useState(false);

    // set state of dates using function setDates 
    const [dates, setDates] = useState({start_date: '', end_date: ''});

    // set boundary dates
    const boundary_date = new Date('2024-06-01T00:00:00');
    const curr_date = Date.now();

    // handle date from form
    function handleDate(e){
        // prevent default action from occuring
        e.preventDefault();

        // get data from form
        const form = e.target;
        const formData = new FormData(form);

        // assign data to variable
        const start_date = formData.get("start_date");
        const end_date = formData.get("end_date");

        console.log(start_date);
        console.log(boundary_date);

        // convert date to Date object
        const start_date_convert = new Date(start_date);
        const end_date_convert = new Date(end_date);

        // check for empty fields and valid input
        if (start_date === "" || start_date_convert < boundary_date){
            alert("Invalid start date");
            return false;
        } else if (end_date === "" || end_date_convert > curr_date){
            alert("Invalid end date");
            return false;
        } else if (start_date_convert > end_date_convert){
            alert("Invalid date range");
            return false;
        }

        // set state of date variable
        setDates({start_date,end_date});

        // show that form has been submitted
        setSubmitted(true);

        return true;
    }

    // pass to main page if submitted
    if (submitted){
        return(
            <TeamDashboardMain start_date={dates.start_date} end_date={dates.end_date}/>
        );
    }
    
    return(
        <form className='DateForm' onSubmit={handleDate}>
            <h3>
                Enter a date range:
            </h3>
            <p></p>
            <label for="start_date">Start Date: </label> 
            <input type="date" name="start_date"/> <br/><br/>
            <label for="end_date">End Date: </label>
            <input type="date" name="end_date"/> <br/><br/>
            <button type="submit">Submit</button> 
        </form>   
    );
}

export default TeamDashboard;