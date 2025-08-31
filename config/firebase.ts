import { getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD-IyQwUCsbrZG5Hqa7f_TJknbc0fAONo0",
  authDomain: "fir-9c7e5.firebaseapp.com",
  projectId: "fir-9c7e5",
  storageBucket: "fir-9c7e5.firebasestorage.app",
  messagingSenderId: "821749006709",
  appId: "1:821749006709:web:d5ca049706b32ed971133c"
};

// Initialize Firebase
let app;
if (getApps().length === 0) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

// Initialize Firestore
export const db = getFirestore(app);

// Initialize Auth with AsyncStorage persistence
export const auth = getAuth(app);

export default app;
