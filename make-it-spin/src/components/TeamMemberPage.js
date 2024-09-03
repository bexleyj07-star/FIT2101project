import React, { useState } from 'react';
import './TeamMemberPageStyles.css';

const TeamMemberPage = () => {
    const [members, setMembers] = useState([
        { initials: 'LC', name: 'Liang Chen', color: '#f44336' },
        { initials: 'BD', name: "Bexley Jai D'Rozario", color: '#9c27b0' },
        { initials: 'BM', name: 'Blake Matheson', color: '#2196f3' },
        { initials: 'RJ', name: 'Rishard Jaffereje', color: '#ff9800' },
        { initials: 'TP', name: 'Thomas Pratt', color: '#3f51b5' },
        { initials: 'YX', name: 'Yiyou Xu', color: '#ffeb3b' }
    ]);

    const addMember = () => {
        const newMember = { initials: 'XX', name: 'New Member', color: '#4caf50' };
        setMembers([...members, newMember]);
    };

    const deleteMember = (indexToRemove) => {
        setMembers(members.filter((_, index) => index !== indexToRemove));
    };

    return (
        <div className="container">
            <h1 className="header">Team Name</h1>
            <p className="description">
                Team description goes here. Team description goes here. Team description goes here.
            </p>
            <button className="addButton" onClick={addMember}>Add people</button>
            <ul className="memberList">
                {members.map((member, index) => (
                    <li className="memberItem" key={index}>
                        <div className="avatar" style={{ backgroundColor: member.color }}>{member.initials}</div>
                        <span>{member.name}</span>
                        <button 
                            className="deleteButton" 
                            onClick={() => deleteMember(index)}
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default TeamMemberPage;
