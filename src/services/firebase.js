import { initializeApp } from "firebase/app"
import { getFirestore } from "firebase/firestore"
import {getAuth} from "firebase/auth"

const firebaseConfig = {
   apiKey: "AIzaSyD6NfceD6TQ1MehnSUgM4P3U2QPSyV3bHk",
   authDomain: "client-side-scripting-f0ca7.firebaseapp.com",
   databaseURL: "https://client-side-scripting-f0ca7-default-rtdb.europe-west1.firebasedatabase.app",
   projectId: "client-side-scripting-f0ca7",
   storageBucket: "client-side-scripting-f0ca7.firebasestorage.app",
   messagingSenderId: "913772912382",
   appId: "1:913772912382:web:1209238f45e9ad921a4faf",
   measurementId: "G-ZW3J5Y1Q8B"
};

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const database = getFirestore(app)