import React from "react";
import myData from "../TeamMembers.json";

function TeamDashboardMain({start_date, end_date}) {
    return(
        <div>
            <p>
                Start date: {start_date}
            </p>
            <p>
                End date: {end_date}
            </p>
            <TeamMembers/>
        </div>
    )
}

function TeamMembers(){
    return(
        <div>
            {myData.map((member, index) => (
                <p key={index}>{member.name}</p>
            ))}
        </div>
    )
}

export default TeamDashboardMain;