import React, { useEffect, useState } from 'react';
import { collection, addDoc, doc, deleteDoc, getDocs, updateDoc, arrayUnion, getDoc } from 'firebase/firestore'; 
import { db } from '../firebase.js';
import './TaskInfo.css'

const TaskInfo = ({task, onClose}) => {
    // Function to allow modal to persist
    const handleModalClick = (event) => {
        event.stopPropagation();
      };

    return(
        <div className="info-modal-overlay">
            <div className="info-modal-content" onClick={handleModalClick}>
                <h2>{task.Name}</h2>
                <ul className="no-bullets">
                    <li>
                    <strong>Description:</strong> {task.Description} <br />
                    <strong>Bug/Story:</strong> {task.BugStory} <br />
                    <strong>Story Points:</strong> {task.StoryPoints}<br/>
                    <strong>History:</strong>
                    <ul>
                        {task.MemberHistory && task.MemberHistory.length > 0 ? (
                            task.MemberHistory.map((entry, index) => (
                                <li key={index}>
                                    {entry.name} - {entry.date}
                                </li> )) ) : (
                                     <li>No member history available</li>)}
                    </ul>
                    </li>
                </ul>
                <button className="close-button" onClick={onClose}>
                    Close
                </button>
            </div>
        </div>
    )
}

export default TaskInfo;