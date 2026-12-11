// ============================================================
//  🔥 FIREBASE CONFIGURATION — Rahul Dharjiya Portfolio
// ============================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-storage.js";

const firebaseConfig = {
    apiKey: "AIzaSyDabsQMokDNIrc2m5AO_Mb8MnrktDIQ5_Q",
    authDomain: "portfolio-data-3f28f.firebaseapp.com",
    projectId: "portfolio-data-3f28f",
    storageBucket: "portfolio-data-3f28f.firebasestorage.app",
    messagingSenderId: "617041527384",
    appId: "1:617041527384:web:47b6c8b6287ec69666802d",
    measurementId: "G-7YPZRF8JGG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firebase Services
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
