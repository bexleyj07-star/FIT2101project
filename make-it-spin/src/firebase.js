 // import required functions
 import { initializeApp } from "firebase/app";
 import { getFirestore } from "firebase/firestore";

 // import configuration settings from file
 const firebaseConfig = {
    apiKey: "AIzaSyCtoRXrM2Cpp2En7J1Gshf93bis9r8CaRI",
    authDomain: "makeitspin-b0cb9.firebaseapp.com",
    databaseURL: "https://makeitspin-b0cb9-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "makeitspin-b0cb9",
    storageBucket: "makeitspin-b0cb9.appspot.com"
}


 // initialise Firebase
 const app = initializeApp(firebaseConfig);

 // export firestore database for use in files
 export const db = getFirestore(app);