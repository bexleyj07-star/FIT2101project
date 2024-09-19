 // import required functions
 import { initializeApp } from "firebase/app";
 import { getFirestore } from "firebase/firestore";

 // import configuration settings from file
 import firebaseConfig from "./config";

 // initialise Firebase
 const app = initializeApp(firebaseConfig);

 // export firestore database for use in files
 export const db = getFirestore(app);