import React, { useState } from 'react';
import TeamDashboardMain from './TeamDashboardMain';

function TeamDashboard() {
    return(
        <div>
            <EnterDateRange/>
        </div>
    );
}

function EnterDateRange() {
    const [submitted, setSubmitted] = useState(false);
    const [dates, setDates] = useState({start_date: '', end_date: ''})

    function handleDate(e){
        e.preventDefault();

        const form = e.target;
        const formData = new FormData(form);

        const start_date = formData.get("start_date");
        const end_date = formData.get("end_date");

        setDates({start_date,end_date});

        setSubmitted(true);
    }

    if (submitted){
        return(
            <TeamDashboardMain start_date={dates.start_date} end_date={dates.end_date}/>
        );
    }
    
    return(
        <form onSubmit={handleDate}>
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