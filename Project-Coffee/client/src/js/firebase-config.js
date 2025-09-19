import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js";
const firebaseConfig = {
    apiKey: "AIzaSyCMcHmgkoRffjYuIu2V8yTjrJUl_JuPx9M",
    authDomain: "coffee-7c884.firebaseapp.com",
    projectId: "coffee-7c884",
    storageBucket: "coffee-7c884.firebasestorage.app",
    messagingSenderId: "638502944728",
    appId: "1:638502944728:web:a37107dc1112a4deec7cad",
    measurementId: "G-XX4PX8E454"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);
export { auth, db };