// Firebase si inizializza una volta sola, qui. Il resto del progetto non lo
// importa mai: parla solo con auth.js, esattamente come oggi parla con
// dettagli.js senza sapere se dietro c'e' OMDb o TMDB.
//
// La apiKey di Firebase non e' un segreto come quella di OMDb: identifica il
// progetto e finisce nel bundle di qualunque sito che usi Firebase. Sta nel
// .env per coerenza con le altre, non perche' vada nascosta. Quello che
// protegge i dati sono le regole di Firestore, che scriveremo con la lista.
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const app = initializeApp({
	apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
	authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
	projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
	storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
	messagingSenderId: import.meta.env.VITE_FIREBASE_SENDER_ID,
	appId: import.meta.env.VITE_FIREBASE_APP_ID,
});

export const auth = getAuth(app);
export const db = getFirestore(app);
