import React, { useState } from 'react';

function TeamDashboard() {
    return(
        <div>
            <EnterDateRange/>
        </div>
    );
}

function TestPage() {
    return(
        <p>
            this works
        </p>
    )
}

function EnterDateRange() {
    const [submitted, setSubmitted] = useState(false);

    function handleDate(e){
        e.preventDefault();

        const form = e.target;
        const formData = new FormData(form);

        const start_date = formData.get("start_date");
        const end_date = formData.get("end_date");

        console.log(start_date);
        console.log(end_date);

        setSubmitted(true);
    }

    if (submitted){
        return(
            <TestPage/>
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