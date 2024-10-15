import React, { useState, useEffect } from 'react';
import { collection, getDocs, addDoc, deleteDoc, doc, updateDoc } from "firebase/firestore"; 
import { db } from '../firebase'; 
import './TeamMemberPageStyles.css';
import { FaEdit, FaTrashAlt } from 'react-icons/fa';

const TeamMemberPage = () => {
    const [members, setMembers] = useState([]);
    const [teamName, setTeamName] = useState("Team Name");
    const [teamDescription, setTeamDescription] = useState("Team description goes here.");
    const [isEditing, setIsEditing] = useState(false);
    const [showAddMemberForm, setShowAddMemberForm] = useState(false); 
    const [newMemberName, setNewMemberName] = useState(''); 
    const [newMemberEmail, setNewMemberEmail] = useState(''); 
    const [editingMember, setEditingMember] = useState(null); 

    useEffect(() => {
        const fetchMembers = async () => {
            const membersCollection = collection(db, "team_members");
            const membersSnapshot = await getDocs(membersCollection);
            const membersList = membersSnapshot.docs.map(doc => ({
                id: doc.id, 
                ...doc.data() 
            }));
            setMembers(membersList); 
        };
        fetchMembers();
    }, []); 

    const handleAddMember = async (e) => {
        e.preventDefault();
        if (newMemberName && newMemberEmail) {
            const initials = newMemberName.split(' ').map(word => word[0]).join('');
            const username = newMemberEmail.split('@')[0]; // Extract username from email
            const newMember = { 
                initials, 
                name: newMemberName, 
                email: newMemberEmail, 
                username: username, // Add username field
                color: '#4caf50', 
                password: '12345' 
            };

            const docRef = await addDoc(collection(db, "team_members"), newMember);

            setMembers([...members, { ...newMember, id: docRef.id }]);
            setNewMemberName('');
            setNewMemberEmail('');
            setShowAddMemberForm(false);
        } else {
            alert('Both name and email are required to add a new member.');
        }
    };

    const deleteMember = async (memberId) => {
        const memberDocRef = doc(db, "team_members", memberId);
        await deleteDoc(memberDocRef);

        setMembers(members.filter(member => member.id !== memberId));
    };

    const startEditingMember = (member) => {
        setEditingMember(member);
        setNewMemberName(member.name);
        setNewMemberEmail(member.email);
        setShowAddMemberForm(true);
    };

    const handleUpdateMember = async (e) => {
        e.preventDefault();
        const updatedMember = { ...editingMember, name: newMemberName, email: newMemberEmail };
        const memberDocRef = doc(db, "team_members", editingMember.id);

        await updateDoc(memberDocRef, updatedMember);
        setMembers(members.map(member => member.id === editingMember.id ? updatedMember : member));
        setEditingMember(null);
        setNewMemberName('');
        setNewMemberEmail('');
        setShowAddMemberForm(false);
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
                <button className="editButton" onClick={() => setMembers([...members].sort((a, b) => a.name.localeCompare(b.name)))}>
                    Sort by Name
                </button>
                <ul className="memberList">
                    {members.map((member) => (
                        <li className="memberItem" key={member.id}>
                            <div className="avatar" style={{ backgroundColor: member.color }}>{member.initials}</div>
                            <div className="memberDetails">
                                <span>{member.name}</span> - <span>{member.email}</span> ({member.username}) 
                            </div>
                            <button 
                                className="editButton" 
                                onClick={() => startEditingMember(member)}
                            >
                                <FaEdit /> 
                            </button>
                            <button 
                                className="deleteButtonTeam" 
                                onClick={() => deleteMember(member.id)}
                            >
                                <FaTrashAlt />  
                            </button>
                        </li>
                    ))}
                </ul>
                
                {/* Add/Edit Member Form */}
                {showAddMemberForm ? (
                    <form className="addMemberForm" onSubmit={editingMember ? handleUpdateMember : handleAddMember}>
                        <input 
                            type="text" 
                            placeholder="Enter name" 
                            value={newMemberName} 
                            onChange={(e) => setNewMemberName(e.target.value)}
                            className="inputField"
                        />
                        <input 
                            type="email" 
                            placeholder="Enter email" 
                            value={newMemberEmail} 
                            onChange={(e) => setNewMemberEmail(e.target.value)}
                            className="inputField"
                        />
                        <button type="submit" className="saveButton">{editingMember ? 'Update Member' : 'Add Member'}</button>
                        <button type="button" className="cancelButton" onClick={() => setShowAddMemberForm(false)}>
                            Cancel
                        </button>
                    </form>
                ) : (
                    <button className="editButton" onClick={() => setShowAddMemberForm(true)}>
                        Add people
                    </button>
                )}
            </div>
        </div>
    );
};

export default TeamMemberPage;