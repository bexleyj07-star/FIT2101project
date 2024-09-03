import React from "react";
import myData from "../TeamMembers.json";
import "./TeamDashboardMain.css";

function TeamDashboardMain({start_date, end_date}) {
    return(
        <div>
            <p>
                Start date: {start_date} End date: {end_date}
            </p>
            <TeamMembers/>
        </div>
    )
}

function TeamMembers(){
    return(
        <div>
            <h2>
                Member List
            </h2>

            {myData.map((member, index) => (
                <table>
                    <thead>
                        <tr>
                            <th scope="col">Name</th>
                            <th scope="col">Email</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <th scope="row" key={index}>{member.name}</th>
                            <td>{member.email}</td>
                        </tr>
                    </tbody>    
            </table>
            ))}

            
        </div>
    )
}

export default TeamDashboardMain;