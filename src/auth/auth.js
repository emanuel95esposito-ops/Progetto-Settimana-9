// Accesso. Stessa interfaccia del Progetto-Settimana-7 — login, registra,
// logout, messaggioAuth — ma sotto c'e' Firebase al posto di fetch piu' token
// nel localStorage. La sessione la tiene l'SDK: non c'e' niente da salvare a
// mano e niente da controllare all'avvio.
import {
	createUserWithEmailAndPassword,
	onAuthStateChanged,
	signInWithEmailAndPassword,
	signOut,
} from 'firebase/auth';
import { auth } from './firebase.js';

// Firebase restituisce un oggetto pieno di campi che all'app non servono:
// tengo solo quello che la navbar deve mostrare
const normalizza = (utente) =>
	utente
		? {
				id: utente.uid,
				nome: utente.displayName || utente.email?.split('@')[0] || 'utente',
				email: utente.email,
			}
		: null;

export const utenteCorrente = () => normalizza(auth.currentUser);

// prende il posto di verificaSessione: Firebase avvisa da solo quando
// l'utente cambia, anche al primo caricamento e dopo un refresh della pagina.
// restituisce la funzione per smettere di ascoltare, da chiamare nel
// componentWillUnmount di chi si e' messo in ascolto
export const osservaUtente = (quandoCambia) =>
	onAuthStateChanged(auth, (utente) => quandoCambia(normalizza(utente)));

export const login = async (email, password) => {
	const credenziali = await signInWithEmailAndPassword(auth, email, password);
	return normalizza(credenziali.user);
};

export const registra = async (email, password) => {
	const credenziali = await createUserWithEmailAndPassword(
		auth,
		email,
		password,
	);
	return normalizza(credenziali.user);
};

export const logout = () => signOut(auth);

// Firebase mette il motivo in err.code: qui diventa una frase leggibile.
// 'invalid-credential' copre sia email inesistente sia password sbagliata,
// ed e' voluto: dire quale delle due e' sbagliata aiuta chi prova a indovinare
const MESSAGGI = {
	'auth/invalid-credential': 'Email o password non corretti.',
	'auth/invalid-email': "L'indirizzo email non e' valido.",
	'auth/user-not-found': 'Email o password non corretti.',
	'auth/wrong-password': 'Email o password non corretti.',
	'auth/email-already-in-use':
		"Questa email ha gia' un account. Prova ad accedere.",
	'auth/weak-password': 'La password deve avere almeno sei caratteri.',
	'auth/too-many-requests': 'Troppi tentativi. Riprova fra qualche minuto.',
	'auth/network-request-failed':
		'Impossibile contattare il servizio di accesso. Controlla la connessione.',
};

export const messaggioAuth = (errore) =>
	MESSAGGI[errore?.code] || 'Accesso non riuscito. Riprova tra poco.';
