import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyBjrhcP8JafHuC4MsXt_6z7m6jLQz6Bd8A",
  authDomain: "mocktest-2cd13.firebaseapp.com",
  projectId: "mocktest-2cd13",
  storageBucket: "mocktest-2cd13.firebasestorage.app",
  messagingSenderId: "314268220641",
  appId: "1:314268220641:web:ad907de29e67c42f4b4ba0",
  measurementId: "G-2HVRVGC27E"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);