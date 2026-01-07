// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAR170_vwPOtGhf0McUwWgI3m-KVaGYpoQ",
  authDomain: "ragency-60e5f.firebaseapp.com",
  projectId: "ragency-60e5f",
  storageBucket: "ragency-60e5f.firebasestorage.app",
  messagingSenderId: "451684831330",
  appId: "1:451684831330:web:c0c32cb99c26f9256b813b",
  measurementId: "G-41GB87HQV0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);