
import { initializeApp } from "firebase/app";
import {getFirestore} from 'firebase/firestore'
import {getAuth} from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyAGt9aIHktZdsPYUQxd9pUNsUvD5CbwE_I",
  authDomain: "reactlinks-9847d.firebaseapp.com",
  projectId: "reactlinks-9847d",
  storageBucket: "reactlinks-9847d.firebasestorage.app",
  messagingSenderId: "379734689079",
  appId: "1:379734689079:web:9e103de1c5560ebc7d46b2"
};


const app = initializeApp(firebaseConfig);
const auth =  getAuth(app);
const db = getFirestore(app);

export {auth, db};

