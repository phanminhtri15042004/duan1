export const TMDB_API_KEY = "9d7aa8c9a6d91cfecd3b461732d84ba6";
// Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/11.8.1/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.8.1/firebase-analytics.js";
  import { getAuth } from "https://www.gstatic.com/firebasejs/11.8.1/firebase-auth.js";
  import { getFirestore } from "https://www.gstatic.com/firebasejs/11.8.1/firebase-firestore.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyBSCSPkxDq7L7Nad1pz8JSk7iMb7Zzcegs",
    authDomain: "phimchieurap-e9526.firebaseapp.com",
    projectId: "phimchieurap-e9526",
    storageBucket: "phimchieurap-e9526.firebasestorage.app",
    messagingSenderId: "756491154261",
    appId: "1:756491154261:web:ba29564d095f12aa5b75dc",
    measurementId: "G-G5BPB3MDHM"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);

  // Initialize Firebase Authentication and get a reference to the service
  const auth = getAuth(app);

  // Initialize Cloud Firestore and get a reference to the service
  const db = getFirestore(app);

  export {auth , db}