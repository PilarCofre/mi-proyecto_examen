import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";


const firebaseConfig = {
  apiKey:  "AIzaSyAlQ4j-fZFscEfiNGFh_Risetgz5tLkayw",
  authDomain: "mi-proyecto-examen.firebaseapp.com",//"TU_AUTH_DOMAIN",
  projectId:  "mi-proyecto-examen",
  storageBucket:  "mi-proyecto-examen.firebasestorage.app",
 messagingSenderId: "690114629515",
 appId:  "1:690114629515:web:4d0317c9149640e53d298e",
measurementId: "G-XKCFFRWS36"
};

const app = initializeApp(firebaseConfig);



export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
