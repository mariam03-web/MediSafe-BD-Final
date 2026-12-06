
// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyCRIXZO4JPoebKImhcXuBk8fy_mHBYTtxc",
  authDomain: "medisafe-bd-75113.firebaseapp.com",
  projectId: "medisafe-bd-75113",
  storageBucket: "medisafe-bd-75113.firebasestorage.app",
  messagingSenderId: "340059388297",
  appId: "1:340059388297:web:fcf1fc2482e71b3c5e8958",
  measurementId: "G-V6SG650E3N"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Firebase Authentication
const auth = firebase.auth();

// Cloud Firestore Database
const db = firebase.firestore();
