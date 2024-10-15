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
        this.worklog = undefined;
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

    setWorklog(worklog) {
        this.worklog = worklog;
    }

    getWorklog() {
        return this.worklog;
    }
}
// date range
var days;

// member map
var member_map = new Map();

// function to load data before rendering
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

    // time in milliseconds since epoch
    const end_time = end_date_format.getTime();
    const start_time = start_date_format.getTime();

    days = Math.round((end_time - start_time)/(1000 * 60 * 60 * 24)) + 1;

    // generate a map for worklog
    const generateWorklog = () => {
        const worklog = new Map();

        // create keys equal to number of days of period
        for (let i = 0; i < days; i++){
            const logDate = new Date(start_time + ((1000 * 60 * 60 * 24) * (i)));
            worklog.set(i,[logDate,0]);
        }

        return worklog;
    }

    // run through members
    snapshot_members.forEach((doc) => {
        const member_name = doc.data().name;
        const member_email = doc.data().email;

        // create object with data
        const new_member = new Member(member_name,member_email)
        
        // create new worklog
        const worklog = generateWorklog();
        new_member.setWorklog(worklog);

        // push object into map with email as key (primary key)
        member_map.set(member_name,new_member);
        });

    // run through worklogs
    snapshot_worklog.forEach((doc) => {
            // retrieve date into constant
            const log_date = doc.data().date.toDate();

            // if the log date is outside of what we want, return
            if (start_date_format > log_date || end_date_format < log_date){
                return;
            };

            // retrieve attributes into constants
            const log_name = doc.data().user_name;

            // check if member in map
            if (!(member_map.has(log_name))){
                return; 
            }

            // convert hours to num
            const log_hours = Number(doc.data().hours); 
            
            // add hours to total hours worked
            const member1 = member_map.get(log_name);
            member1.addTotal(log_hours);

            // get worklog
            const updated_log = member1.getWorklog();

            // format date of worklog into day since start
            const log_time = log_date.getTime();
            const log_day = Math.round((log_time - start_time)/(1000 * 60 * 60 * 24));

            // add formatted time to log date
            updated_log.get(log_day)[1] += log_hours;
        });
}

// page containing main content of team dashboard
function TeamDashboardMain({start_date, end_date}) {
    const [loading, setLoading] = useState(true);

    // run before render
    useEffect(() => {
        LoadData({start_date,end_date}).then(() => setLoading(false));
    }, [start_date,end_date]);

    // while loading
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
        <div className="listMembersContainer">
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
        <ul className="listMembers">
            {Array.from(member_map).map(([key, value]) => {
                return <CardViewMember member={value}/>
            })}
        </ul>
    )
}

function CardViewMember({member}){
    return(
        <li className="teamDashMember" key={member.getEmail()}>
            <div className="teamDashMemberDetails">
                <span>{member.getName()}</span> <span>{member.getEmail()}</span> <span>{member.getTotal() / days}</span>
            </div>
            <button className="buttonFragment">
                View Graph
            </button>
        </li>
    )
}

function Popup(){

}

export default TeamDashboardMain;
