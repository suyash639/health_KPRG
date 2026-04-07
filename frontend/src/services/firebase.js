import { initializeApp } from "firebase/app";
import { getDatabase, ref } from "firebase/database";

const firebaseConfig = {

    apiKey: "AIzaSyDvGI2f3RquFO7l6hS-XcIzjcgrvUI8tD8",

    authDomain: "xgffxg-176d9.firebaseapp.com",

    databaseURL: "https://xgffxg-176d9-default-rtdb.firebaseio.com",

    projectId: "xgffxg-176d9",

    storageBucket: "xgffxg-176d9.firebasestorage.app",

    messagingSenderId: "75181228831",

    appId: "1:75181228831:web:20a74d417ecc618c60662a",

    measurementId: "G-9E1Z233TTJ"

};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export const predictionsRef = ref(database, "patients/user_1");
export const sensorDataRef = ref(database, "sensorData");
export { database };
