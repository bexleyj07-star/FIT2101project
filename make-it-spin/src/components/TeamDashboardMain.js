import React from "react";

function TeamDashboardMain({start_date, end_date}) {
    return(
        <div>
            <p>
                Start date: {start_date}
            </p>
            <p>
                End date: {end_date}
            </p>
        </div>
    )
}

export default TeamDashboardMain;