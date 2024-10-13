import React, { useEffect, useState } from "react";
import "./TeamDashboardMain.css";

import { collection, getDocs, query } from "firebase/firestore";
import { db } from "../firebase.js";

// class representing a member object containing relevant information
class Member {
    // constructor
    constructor(name, email) {
        this.name = name;
        this.email = email;
        this.total = 0;
    }

    // getter method for email
    getEmail() {
        return this.email;
    }

    // add to total
    addTotal(num) {
        this.total += num;
    }

    // getter method for total hours worked
    getTotal() {
        return this.total;
    }

    // getter method for name
    getName() {
        return this.name;
    }
}
// date range
var days;

// member map
var member_map = new Map();

async function LoadData({start_date, end_date}) {
    // snapshot all members
    const query_members = getDocs(query(collection(db, 'team_members')));

    // snapshot all worklogs
    const query_worklog = getDocs(query(collection(db, 'worklog')));

    // promise for snapshot to return
    const [snapshot_members, snapshot_worklog] = await Promise.all([query_members,query_worklog]);

    // get days between time period to average out 
    const end_date_format = new Date(end_date);
    const start_date_format = new Date(start_date);

    const end_time = end_date_format.getTime();
    const start_time = start_date_format.getTime();

    days = Math.round((end_time - start_time)/(1000 * 60 * 60 * 24)) + 1;
    console.log(days);

    // run through members
    snapshot_members.forEach((doc) => {
        const member_name = doc.data().name;
        const member_email = doc.data().email;

        // create object with data
        const new_member = new Member(member_name,member_email)

        // push object into map with email as key (primary key)
        member_map.set(member_email,new_member);
        });

    snapshot_worklog.forEach((doc) => {
            // retrieve date into constant
            const log_date = Date.parse(doc.data().date);

            // if the log date is outside of what we want, return
            if (start_date_format > log_date || end_date_format < log_date){
                return;
            };

            // retrieve attributes into constants
            const log_email = doc.data().user_email;
            console.log(log_email);
            console.log(member_map.has(log_email));
            console.log(member_map);

            if (!(member_map.has(log_email))){
                return; 
            }

            // convert hours to num
            const log_hours = Number(doc.data().hours); 
            console.log('hello ' + log_hours);
            
            // add hours to total hours worked
            const member1 = member_map.get(log_email);
            member1.addTotal(log_hours);
            console.log(member1);

            console.log(member_map);
        });
}

// page containing main content of team dashboard
function TeamDashboardMain({start_date, end_date}) {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        LoadData({start_date,end_date}).then(() => setLoading(false));
    }, [start_date,end_date]);

    if (loading) {
        return <div>Loading</div>
    }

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
        <div>
            <h1>
            Member List    
            </h1>
            <ListMembers/>
        </div>
    )
}

// section displaying list members
function ListMembers(){
    return( 
        <table>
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
                        <td>{value.getName()}</td>
                        <td>{value.getEmail()}</td>
                        <td>{value.getTotal() / days}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}

export default TeamDashboardMain;
