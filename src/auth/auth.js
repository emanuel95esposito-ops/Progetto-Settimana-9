// Accesso. Stessa interfaccia del Progetto-Settimana-7 — login, registra,
// logout, messaggioAuth — ma sotto c'e' Firebase al posto di fetch piu' token
// nel localStorage. La sessione la tiene l'SDK: non c'e' niente da salvare a
// mano e niente da controllare all'avvio.
import {
	createUserWithEmailAndPassword,
	onAuthStateChanged,
	signInWithEmailAndPassword,
	signOut,
	updateProfile,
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
// Firebase avvisa quando l'utente entra o esce, ma NON quando cambia il suo
// profilo: dopo updateProfile il nome nuovo resterebbe fuori dallo schermo
// fino al prossimo ricaricamento. Tengo quindi l'elenco di chi ascolta, per
// poter dare la notizia io
const ascoltatori = new Set();

export const osservaUtente = (quandoCambia) => {
	ascoltatori.add(quandoCambia);
	const smetti = onAuthStateChanged(auth, (utente) =>
		quandoCambia(normalizza(utente)),
	);

	return () => {
		ascoltatori.delete(quandoCambia);
		smetti();
	};
};

export const login = async (email, password) => {
	const credenziali = await signInWithEmailAndPassword(auth, email, password);
	return normalizza(credenziali.user);
};

export const registra = async (nome, email, password) => {
	const credenziali = await createUserWithEmailAndPassword(
		auth,
		email,
		password,
	);

	// il nome non si passa alla creazione: va scritto subito dopo, sull'utente
	// appena nato, e poi annunciato a mano (vedi il commento sugli ascoltatori)
	await updateProfile(credenziali.user, { displayName: nome });

	const utente = normalizza(credenziali.user);
	ascoltatori.forEach((avvisa) => avvisa(utente));
	return utente;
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
	'auth/weak-password': 'La password non e’ abbastanza robusta.',
	'auth/too-many-requests': 'Troppi tentativi. Riprova fra qualche minuto.',
	'auth/network-request-failed':
		'Impossibile contattare il servizio di accesso. Controlla la connessione.',
};

export const messaggioAuth = (errore) =>
	MESSAGGI[errore?.code] || 'Accesso non riuscito. Riprova tra poco.';

// Le regole della password stanno qui, in un posto solo: il form le mostra
// con REGOLE_PASSWORD e le controlla con controllaPassword prima di disturbare
// il servizio. Firebase da parte sua ne impone una sola, sei caratteri: queste
// sono piu' severe, quindi il suo rifiuto non si vede quasi mai
export const REGOLE_PASSWORD =
	'Almeno otto caratteri, con un numero e un carattere speciale.';

export const controllaPassword = (password) => {
	if (password.length < 8) {
		return 'La password deve avere almeno otto caratteri.';
	}
	if (!/[0-9]/.test(password)) {
		return 'La password deve contenere almeno un numero.';
	}
	if (!/[^A-Za-z0-9]/.test(password)) {
		return 'La password deve contenere almeno un carattere speciale (per esempio ! ? . - _ @).';
	}
	return null;
};
