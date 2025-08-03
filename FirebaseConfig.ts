// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getStorage} from "firebase/storage";
import { getAuth } from "firebase/auth";
import {getFirestore} from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCWZiIWdgEUy59OOY4UxiqBe82Lxo7xFC8",
  authDomain: "zill-22a60.firebaseapp.com",
  projectId: "zill-22a60",
  storageBucket: "zill-22a60.appspot.com",
  messagingSenderId: "971687243641",
  appId: "1:971687243641:web:e1e8f41697f7be398fc9a8"
};


export const FIREBASE_APP = initializeApp(firebaseConfig);
export const FIREBASE_AUTH = getAuth(FIREBASE_APP);
export const FIREBASE_DB = getFirestore(FIREBASE_APP);
