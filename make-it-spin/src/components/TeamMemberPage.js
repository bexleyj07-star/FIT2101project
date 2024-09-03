import React from 'react';

const TeamMemberPage = () => {
    return (
        <div style={styles.container}>
            <h1 style={styles.header}>Make It Spin</h1>
            <p style={styles.description}>
                Team description goes here. Team description goes here. Team description goes here.
            </p>
            <button style={styles.addButton}>Add people (doesnt add yet)</button>
            <ul style={styles.memberList}>
                <li style={styles.memberItem}>
                    <div style={{...styles.avatar, backgroundColor: '#f44336'}}>LC</div>
                    <span>Lianq Chen</span>
                </li>
                <li style={styles.memberItem}>
                    <div style={{...styles.avatar, backgroundColor: '#9c27b0'}}>BD</div>
                    <span>Bexley Jai D'Rozario</span>
                </li>
                <li style={styles.memberItem}>
                    <div style={{...styles.avatar, backgroundColor: '#2196f3'}}>BM</div>
                    <span>Blake Matheson</span>
                </li>
                <li style={styles.memberItem}>
                    <div style={{...styles.avatar, backgroundColor: '#ff9800'}}>RJ</div>
                    <span>Rishard Jaffereje</span>
                </li>
                <li style={styles.memberItem}>
                    <div style={{...styles.avatar, backgroundColor: '#3f51b5'}}>TP</div>
                    <span>Thomas Pratt</span>
                </li>
                <li style={styles.memberItem}>
                    <div style={{...styles.avatar, backgroundColor: '#ffeb3b'}}>YX</div>
                    <span>Yiyou Xu</span>
                </li>
            </ul>
        </div>
    );
};

const styles = {
    container: {
        width: '300px',
        margin: '0 auto',
        textAlign: 'left',
    },
    header: {
        fontSize: '24px',
        fontWeight: 'bold',
    },
    description: {
        fontSize: '14px',
        color: '#666',
        marginBottom: '20px',
    },
    addButton: {
        display: 'block',
        width: '100%',
        padding: '10px',
        marginBottom: '20px',
        backgroundColor: '#e0e0e0',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
    },
    memberList: {
        listStyleType: 'none',
        padding: 0,
    },
    memberItem: {
        display: 'flex',
        alignItems: 'center',
        marginBottom: '10px',
    },
    avatar: {
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        marginRight: '10px',
        fontWeight: 'bold',
    }
};

export default TeamMemberPage;
