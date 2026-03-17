import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA1VhTQPUnGKFO657f3EgeNPF4UImcEyog",
  authDomain: "pura-belleza-react.firebaseapp.com",
  projectId: "pura-belleza-react",
  storageBucket: "pura-belleza-react.firebasestorage.app",
  messagingSenderId: "1020942480367",
  appId: "1:1020942480367:web:5ed00cb59a1cbd94d4fc1a",
  measurementId: "G-HK0MZSJNWW"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
