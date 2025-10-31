import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyAq8FCUFG5KjN2xp0qiuevEcwRDmmQvoYw",
    authDomain: "club-english-members.firebaseapp.com",
    projectId: "club-english-members",
    storageBucket: "club-english-members.firebasestorage.app",
    messagingSenderId: "881747681831",
    appId: "1:881747681831:web:38a19a9172b5d6f921a402"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
