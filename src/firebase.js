// File: src/firebase/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC2C2fTIv6dzjr_PRBV2-whiOBRLehcI80",
  authDomain: "jahidportfolio-89255.firebaseapp.com",
  projectId: "jahidportfolio-89255",
  storageBucket: "jahidportfolio-89255.firebasestorage.app",
  messagingSenderId: "745831592331",
  appId: "1:745831592331:web:f8f622f8c2ae64ffe47f8e",
  measurementId: "G-0DEHP8EX8R",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);
export default app;


