import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAIpYw53uTyxFi4o7qOhRbDnWZFrhDWXmI",
  authDomain: "smartscoreboard-ca14c.firebaseapp.com",
  projectId: "smartscoreboard-ca14c",
  storageBucket: "smartscoreboard-ca14c.firebasestorage.app",
  messagingSenderId: "628188191116",
  appId: "1:628188191116:web:cf169f52fe3a62ac555ea9"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
