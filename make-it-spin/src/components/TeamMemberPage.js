import React from 'react';
import './TeamMemberPageStyles.css';

const TeamMemberPage = () => {
    return (
        <div className="container">
            <h1 className="header">Team Name</h1>
            <p className="description">
                Team description goes here. Team description goes here. Team description goes here
            </p>
            <button className="addButton">Add people</button>
            <ul className="memberList">
                <li className="memberItem">
                    <div className="avatar" style={{backgroundColor: '#f44336'}}>LC</div>
                    <span>Liang Chen</span>
                </li>
                <li className="memberItem">
                    <div className="avatar" style={{backgroundColor: '#9c27b0'}}>BD</div>
                    <span>Bexley Jai D'Rozario</span>
                </li>
                <li className="memberItem">
                    <div className="avatar" style={{backgroundColor: '#2196f3'}}>BM</div>
                    <span>Blake Matheson</span>
                </li>
                <li className="memberItem">
                    <div className="avatar" style={{backgroundColor: '#ff9800'}}>RJ</div>
                    <span>Rishard Jaffereje</span>
                </li>
                <li className="memberItem">
                    <div className="avatar" style={{backgroundColor: '#3f51b5'}}>TP</div>
                    <span>Thomas Pratt</span>
                </li>
                <li className="memberItem">
                    <div className="avatar" style={{backgroundColor: '#ffeb3b'}}>YX</div>
                    <span>Yiyou Xu</span>
                </li>
            </ul>
        </div>
    );
};

export default TeamMemberPage;
