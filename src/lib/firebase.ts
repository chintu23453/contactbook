// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "studio-5574372605-33080",
  "appId": "1:661253167559:web:b89c0c7f4d1f65597e61e2",
  "apiKey": "AIzaSyBVdWXQFnIsyU6mu3DzpWWShQsrlryxJjw",
  "authDomain": "studio-5574372605-33080.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "661253167559"
};

// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
