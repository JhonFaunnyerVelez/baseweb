// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDGtZ7WK1PlVibfzZ88IBo8jr-B-aImqCw",
  authDomain: "yalakuhotel-web.firebaseapp.com",
  projectId: "yalakuhotel-web",
  storageBucket: "yalakuhotel-web.firebasestorage.app",
  messagingSenderId: "575150806767",
  appId: "1:575150806767:web:fd4aefdca60d44950bed1a",
  measurementId: "G-JBC6C4YDXP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

export { app, analytics, db, auth, storage };
