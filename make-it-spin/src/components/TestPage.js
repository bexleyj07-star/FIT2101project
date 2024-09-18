import React, { useState } from 'react';
import { collection, addDoc} from "firebase/firestore";
import { db } from '../firebase.js'

const Sprint = () => {
    const [sprintID, setSprintId] = useState("");
    const [sprintName, setSprintName] = useState("");
    const [sprintStart, setSprintStart] = useState("");
    const [sprintEnd, setSprintEnd] = useState("");

    const addSprint = async (e) => {
        try {
            const sprintRef = await addDoc(collection(db, "sprints"), {
              sprintID: sprintID,
              sprintName: sprintName,
              sprintStart: sprintStart,
              sprintEnd: sprintEnd,    
            });
            console.log("Document written with ID: ", sprintRef.id);
            console.log("Sprint saved with ID: ", sprintID);
          } catch (e) {
            console.error("Error adding document: ", e);
          }
    }

    return (
        <section className='sprints'>
            <div className='sprints'>
                <h1 className='header'>
                    Add Sprint
                </h1>
    
                <input
                    type="text"
                    placeholder="sprint id"
                    onChange={(e)=>setSprintId(e.target.value)}
                    />
    
                <input
                    type="text"
                    placeholder="sprint name"
                    onChange={(e)=>setSprintName(e.target.value)}
                    />
                
                <input
                    type="text"
                    placeholder="sprint start date"
                    onChange={(e)=>setSprintStart(e.target.value)}
                    />
    
                <input
                    type="text"
                    placeholder="sprint end date"
                    onChange={(e)=>setSprintEnd(e.target.value)}
                    />

                <button
                    type="submit"
                    className="btn"
                    onClick={addSprint}
                >
                    I LOVE THIS
                </button>
            </div>
        </section>
    )
}

export default Sprint;
