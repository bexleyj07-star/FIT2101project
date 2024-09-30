import React, { useState, useEffect } from 'react';
import { collection, getDocs, addDoc, deleteDoc, doc } from "firebase/firestore"; // Import deleteDoc
import { db } from '../firebase'; // Correct import path to firebase.js
import './TeamMemberPageStyles.css';

const TeamMemberPage = () => {
    const [members, setMembers] = useState([]);
    const [teamName, setTeamName] = useState("Team Name");
    const [teamDescription, setTeamDescription] = useState("Team description goes here.");
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        // Fetch members from Firestore, including document IDs
        const fetchMembers = async () => {
            const membersCollection = collection(db, "team_members"); // Firestore collection name
            const membersSnapshot = await getDocs(membersCollection);
            const membersList = membersSnapshot.docs.map(doc => ({
                id: doc.id,  // Store document ID
                ...doc.data() // Store other member data
            }));
            setMembers(membersList); // Set members with Firestore data
        };
        fetchMembers();
    }, []); // Empty dependency array to fetch data once on component mount

    const addMember = async () => {
        const name = window.prompt('Enter the name of the new member:');
        const email = window.prompt('Enter the email of the new member:');

        if (name && email) {
            const initials = name.split(' ').map(word => word[0]).join(''); // Generate initials from name
            const newMember = { initials, name, email, color: '#4caf50', password: '12345' };

            // Add new member to Firestore
            const docRef = await addDoc(collection(db, "team_members"), newMember);

            // Update local state with new member and its document ID
            setMembers([...members, { ...newMember, id: docRef.id }]);
        } else {
            alert('Both name and email are required to add a new member.');
        }
    };

    const deleteMember = async (memberId) => {
        // Remove member from Firestore using document ID
        const memberDocRef = doc(db, "team_members", memberId);
        await deleteDoc(memberDocRef);

        // Remove member from local state
        setMembers(members.filter(member => member.id !== memberId));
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
            <div className="content-container">
                <button className="sortButton" onClick={() => setMembers([...members].sort((a, b) => a.name.localeCompare(b.name)))}>
                    Sort by Name
                </button>
                <ul className="memberList">
                    {members.map((member) => (
                        <li className="memberItem" key={member.id}>
                            <div className="avatar" style={{ backgroundColor: member.color }}>{member.initials}</div>
                            <div className="memberDetails">
                                <span>{member.name}</span> - <span>{member.email}</span>
                            </div>
                            <button 
                                className="deleteButton" 
                                onClick={() => deleteMember(member.id)}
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
