import React from 'react';

function TeamDashboard() {
    return(
        <div>
            <EnterDateRange/>
        </div>
    );
}

function EnterDateRange() {
    return(
        <form action="/action_page.php">
            <h3>
                Enter a date range:
            </h3>
            <p>
                
            </p>
            <label for="start_date">Start Date: </label> 
            <input type="date" id="start_date" name="start_date"/> <br/><br/>
            <label for="end_date">End Date: </label>
            <input type="date" id="end_date" name="end_date"/> <br/><br/>
            <input type="submit" value="Submit"/> 
        </form> 
        
    );
}

export default TeamDashboard;