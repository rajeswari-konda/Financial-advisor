// src/firebase.js
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDzTpy0kosZqsSBr4eDDlvnxuNq3Wrbctk", // replace with your actual key
  authDomain: "financial-advisor-b4a1a.firebaseapp.com",
  databaseURL: "https://financial-advisor-b4a1a-default-rtdb.firebaseio.com",
  projectId: "financial-advisor-b4a1a",
  storageBucket: "financial-advisor-b4a1a.appspot.com",
  messagingSenderId: "364473901879",
  appId: "1:364473901879:web:82d4acfb208435c63cb0b2"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export default database;
