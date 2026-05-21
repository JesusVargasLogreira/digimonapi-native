import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
const firebaseConfig = {
    apiKey: "AIzaSyCV48QSNUo2l44cd3Q3yItsJGGYTEq7pzA",
    authDomain: "digimonapi-eca3b.firebaseapp.com",
    projectId: "digimonapi-eca3b",
    storageBucket: "digimonapi-eca3b.firebasestorage.app",
    messagingSenderId: "440920831697",
    appId: "1:440920831697:web:c70f93e3401970005ab7f0"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
export { auth, db };