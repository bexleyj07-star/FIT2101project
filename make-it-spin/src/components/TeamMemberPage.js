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

    const [teamName, setTeamName] = useState("Team Name");
    const [teamDescription, setTeamDescription] = useState("Team description goes here. Team description goes here. Team description goes here.");
    const [isEditing, setIsEditing] = useState(false);

    const addMember = () => {
        const newMember = { initials: 'XX', name: 'New Member', color: '#4caf50' };
        setMembers([...members, newMember]);
    };

    const deleteMember = (indexToRemove) => {
        setMembers(members.filter((_, index) => index !== indexToRemove));
    };

    const toggleEdit = () => {
        setIsEditing(!isEditing);
    };

    const handleNameChange = (e) => {
        setTeamName(e.target.value);
    };

    const handleDescriptionChange = (e) => {
        setTeamDescription(e.target.value);
    };

    return (
        <div className="container">
            <div className="header-container">
                {isEditing ? (
                    <>
                        <input 
                            type="text" 
                            value={teamName} 
                            onChange={handleNameChange} 
                            className="inputField"
                        />
                        <textarea 
                            value={teamDescription} 
                            onChange={handleDescriptionChange} 
                            className="textareaField"
                        />
                        <button className="saveButton" onClick={toggleEdit}>Save</button>
                    </>
                ) : (
                    <>
                        <h1 className="header">{teamName}</h1>
                        <p className="description">{teamDescription}</p>
                        <button className="editButton" onClick={toggleEdit}>Edit</button>
                    </>
                )}
            </div>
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
