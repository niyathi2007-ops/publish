import { initializeApp, getApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "scoopsend",
  "appId": "1:1015795897484:web:cb8130ccb7ec46774097a9",
  "storageBucket": "scoopsend.firebasestorage.app",
  "apiKey": "AIzaSyDnV6zyTXZtEfs8iKyRA911_7oiEGDgvMs",
  "authDomain": "scoopsend.firebaseapp.com",
  "messagingSenderId": "1015795897484"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
