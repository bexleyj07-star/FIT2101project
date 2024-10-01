import React, { useEffect } from "react";
import "./TeamDashboardMain.css";

import { collection, getDocs, query } from "firebase/firestore";
import { db } from "../firebase.js";
// initial array of members
var member_list = [];

// date range
var days;

// snapshot all members
const memberInfo = query(collection(db,"team_members"));
const memberInfoSnapshot = await getDocs(memberInfo);

// run through all snapshotted documents
memberInfoSnapshot.forEach((doc) => {
    // retrieve attributes into constant
    const member_name = doc.data().name;
    const member_email = doc.data().email;

    // create object with data
    var member = {
        name: member_name,
        email: member_email,
        total: 0
    };

    // push object into array with email as key (primary key)
    member_list.push([member_email,member]);
});

// turn member array into map   
var member_map = new Map(member_list);

// page containing main content of team dashboard
function TeamDashboardMain({start_date, end_date}) {
    // format dates into Date objects
    const end_date_format = new Date(end_date);
    const start_date_format = new Date(start_date);

    // convert time to milliseconds and get difference, divide by number of milliseconds in a day
    // to get total days rounded
    days = Math.round((end_date_format.getTime() - start_date_format.getTime())/(1000 * 60 * 60 * 24));

    // get worklog collection's documents
    const getLogs = async () => {
    await getDocs(query(collection(db,"worklog")))
        .then((logInfoSnapshot) => {
            // for each document in snapshot
            logInfoSnapshot.forEach((doc) => {
                    // retrieve date into constant
                    const log_date = Date.parse(doc.data().date);

                    // if the log date is outside of what we want, return
                    if (start_date_format > log_date || end_date_format < log_date){
                        return;
                    };

                    // retrieve attributes into constants
                    const log_email = doc.data().user_email;

                    // convert hours to num
                    const log_hours = Number(doc.data().hours); 
                                                            
                    // add hours to total hours worked
                    member_map.get(log_email)['total'] += log_hours;
            })
        })
    }

    // run getLogs on every render
    useEffect(()=>{
        getLogs();
    });

    return(
        <div>
            <p>
                Start date: {start_date} End date: {end_date}
            </p>
            <TeamMembers/>
        </div>
    )
}

// section displaying team members
function TeamMembers(){
    return(
        <view>
            <h1>
            Member List    
            </h1>
            <ListMembers/>
        </view>
    )
}

// section displaying list members
function ListMembers(){
    return <table>
    <thead>
        <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Average Time</th>
        </tr>
    </thead>
    <tbody>
        {Array.from(member_map).map(([key, value]) => (
            <tr key={key}>
                <td>{value.name}</td>
                <td>{value.email}</td>
                <td>{value.avg / days}</td>
            </tr>
        ))}
    </tbody>
</table>
}

export default TeamDashboardMain;
