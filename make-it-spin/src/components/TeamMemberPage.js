import React, { useState } from 'react';
import './TeamMemberPageStyles.css';

const TeamMemberPage = () => {
    const [members, setMembers] = useState([
        { initials: 'LC', name: 'Liang Chen', email: 'liang.chen@example.com', color: '#f44336' },
        { initials: 'BD', name: "Bexley Jai D'Rozario", email: 'bexley.jai@example.com', color: '#9c27b0' },
        { initials: 'BM', name: 'Blake Matheson', email: 'blake.matheson@example.com', color: '#2196f3' },
        { initials: 'RJ', name: 'Rishard Jaffereje', email: 'rishard.jaffereje@example.com', color: '#ff9800' },
        { initials: 'TP', name: 'Thomas Pratt', email: 'thomas.pratt@example.com', color: '#3f51b5' },
        { initials: 'YX', name: 'Yiyou Xu', email: 'yiyou.xu@example.com', color: '#ffeb3b' }
    ]);

    const [teamName, setTeamName] = useState("Team Name");
    const [teamDescription, setTeamDescription] = useState("Team description goes here. Team description goes here. Team description goes here.");
    const [isEditing, setIsEditing] = useState(false);
    const [showEmail, setShowEmail] = useState(false); // New state for toggling between name and email

    const addMember = () => {
        const name = window.prompt('Enter the name of the new member:');
        const email = window.prompt('Enter the email of the new member:');

        if (name && email) {
            const initials = name.split(' ').map(word => word[0]).join(''); // Generate initials from name
            const newMember = { initials, name, email, color: '#4caf50' };
            setMembers([...members, newMember]);
        } else {
            alert('Both name and email are required to add a new member.');
        }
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

    const toggleShowEmail = () => {
        setShowEmail(!showEmail); // Toggle between showing name and email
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
            <div className="content-container">
                <button className="toggleButton" onClick={toggleShowEmail}>
                    {showEmail ? 'List by Name' : 'List by Email'}
                </button>
                <ul className="memberList">
                    {members.map((member, index) => (
                        <li className="memberItem" key={index}>
                            <div className="avatar" style={{ backgroundColor: member.color }}>{member.initials}</div>
                            <div className="memberDetails">
                                {showEmail ? <span>{member.email}</span> : <span>{member.name}</span>}
                            </div>
                            <button 
                                className="deleteButton" 
                                onClick={() => deleteMember(index)}
                            >
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
                <button className="addButton" onClick={addMember}>Add people</button>
            </div>
        </div>
    );
};

export default TeamMemberPage;
