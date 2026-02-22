import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyBD0_jFV48P2YjVTSEa6nwvR2T1OwSrPS8",
    authDomain: "robotics-education-e5d38.firebaseapp.com",
    projectId: "robotics-education-e5d38",
    storageBucket: "robotics-education-e5d38.firebasestorage.appspot.com",
    messagingSenderId: "1010257050649",
    appId: "1:1010257050649:web:41820a00193f531c2afe88",
    measurementId: "G-HFXV8WPWDD"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
