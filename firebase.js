
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  sendEmailVerification,
  signOut
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  addDoc,
  getDocs,
  query,
  where
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

// BADBOICHILLER FIREBASE CONFIGURATION

const firebaseConfig = {
  apiKey: "AIzaSyC42yMrRj65quAH29kY1u44KHKQABEg8jE",
  authDomain: "badboichiller-marketplac-63b3e.firebaseapp.com",
  projectId: "badboichiller-marketplac-63b3e",
  storageBucket: "badboichiller-marketplac-63b3e.firebasestorage.app",
  messagingSenderId: "941658091433",
  appId: "1:941658091433:web:3fd2c7fd85139598c19eb8",
  measurementId: "G-FTC4JYMW7S"
};

// INITIALIZE FIREBASE

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const db = getFirestore(app);

// EXPORT FIREBASE FUNCTIONS

export {
  auth,
  db,

  // Firestore
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  addDoc,
  getDocs,
  query,
  where,

  // Authentication
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  sendEmailVerification,
  signOut
};
