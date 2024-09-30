import React, { Fragment, useEffect } from "react";
import "./TeamDashboardMain.css";

import { collection, getDocs, query } from "firebase/firestore";
import { db } from "../firebase.js";
// initial array of members
var member_list = [];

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
        'name': member_name,
        'email': member_email,
        'avg': 0
    };

    // push object into array with email as key (primary key)
    member_list.push([member_email,member]);
});

// turn member array into map
const member_map = new Map(member_list);


// page containing main content of team dashboard
function TeamDashboardMain({start_date, end_date}) {
    const getLogs = async () => {
        await getDocs(query(collection(db,"worklog")))
            .then((logInfoSnapshot) => {
                logInfoSnapshot.forEach((doc) => {
                        // retrieve date into constant
                        const log_date = Date.parse(doc.data().date);

                        if (Date(start_date) > log_date || Date(end_date) < log_date){
                            return;
                        };

                        // retrieve attributes into constants
                        const log_email = doc.data().user_email;
                        const log_hours = doc.data().hours;
                        
                        // retrieve member from log using email
                        const member_update = member_map[log_email];
                        // update member object avg hours
                        member_update['avg'] += log_hours;

                        // set new value into map
                        member_map.set(log_email,member_update);
                })
            })
    }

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

function ListMembers(){
    return Array.from(member_map).map(([key,value]) => {
        return <Fragment>
            <text>{value.name} {value.email} {value.avg}</text>
        </Fragment>
    });
}

export default TeamDashboardMain;