// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBL04Dof5s0UtQIfFX7q27ewx2JxwaXXew",
  authDomain: "dragon-auth-573fa.firebaseapp.com",
  projectId: "dragon-auth-573fa",
  storageBucket: "dragon-auth-573fa.firebasestorage.app",
  messagingSenderId: "822037153622",
  appId: "1:822037153622:web:3bd0070f73585f461bb8f7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)