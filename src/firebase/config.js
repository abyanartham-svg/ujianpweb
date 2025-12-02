// Import Firebase SDK
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore"; // <-- Tambahan ini

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBNr1J9Y63HyWjJgRNEgNTCXmZ0VMOEkE0",
  authDomain: "ujianpw-2a96f.firebaseapp.com",
  projectId: "ujianpw-2a96f",
  storageBucket: "ujianpw-2a96f.firebasestorage.app",
  messagingSenderId: "1027569538982",
  appId: "1:1027569538982:web:2df65c7ea324a3f33d6167",
  measurementId: "G-XXH0VK1JDL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firestore
const db = getFirestore(app);

export { db };
