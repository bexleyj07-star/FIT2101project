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


// function for date input
function EnterDateRange() {
    // set state of submitted using function setSubmitted
    const [submitted, setSubmitted] = useState(false);

    // set state of dates using function setDates 
    const [dates, setDates] = useState({start_date: '', end_date: ''})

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

        if (start_date == ""){
            alert("Invalid start date");
        } else if (end_date == ""){
            alert("Invalid end date");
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