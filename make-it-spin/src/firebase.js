 // Importing required functions
 import { initializeApp } from "firebase/app";
 import { getFirestore } from "firebase/firestore";
 import firebaseConfig from "./config";

 // Initialize Firebase
 const app = initializeApp(firebaseConfig);

 // Export firestore database
 // It will be imported into your react app whenever it is needed
 export const db = getFirestore(app);