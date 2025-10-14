// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAOOF3x6X8Mr9i-L8OBJ2LoRCFCk5x1c1M",
  authDomain: "dashboard-fe5da.firebaseapp.com",
  projectId: "dashboard-fe5da",
  storageBucket: "dashboard-fe5da.firebasestorage.app",
  messagingSenderId: "1082458679013",
  appId: "1:1082458679013:web:ec4db6b5f7f28ecb90560c",
  measurementId: "G-ZW1M7QDPBV",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

export const provider = new GoogleAuthProvider();
