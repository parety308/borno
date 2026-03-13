import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: "AIzaSyCAoiuVmsmj_dsx0uU7oR-VfAv-ShXJOOU",
    authDomain: "borno-b2455.firebaseapp.com",
    projectId: "borno-b2455",
    storageBucket: "borno-b2455.firebasestorage.app",
    messagingSenderId: "375540977688",
    appId: "1:375540977688:web:da063967d105748066336d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);
const storage = getStorage(app);

export { app, db, storage };