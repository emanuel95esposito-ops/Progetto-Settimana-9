// «La mia lista» su Firestore: un documento per utente, dentro la raccolta
// 'liste', con l'id uguale all'uid. Le regole del progetto lasciano leggere e
// scrivere solo a chi possiede quell'uid, quindi nessuno vede la lista altrui.
//
// Nel documento salvo le card intere, non i soli imdbID: cosi' la pagina della
// lista si disegna senza chiedere niente a OMDb. Sono cinque campi per titolo,
// il documento resta piccolo.
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { db } from './firebase.js';

const documento = (uid) => doc(db, 'liste', uid);

// solo i campi che servono alla card: il resto della risposta OMDb
// non va messo in un database
const perLaLista = (movie) => ({
	imdbID: movie.imdbID,
	Title: movie.Title,
	Year: movie.Year ?? '',
	Poster: movie.Poster ?? '',
	Type: movie.Type ?? 'movie',
});

// Firestore avvisa a ogni cambio, come fa onAuthStateChanged con l'utente:
// aggiunte e rimozioni si vedono subito, anche da un'altra scheda del browser.
// Se la lettura fallisce non svuoto la lista: un elenco vuoto sembrerebbe una
// lista persa. Tengo quello che c'e' e lascio parlare il messaggio d'errore
export const osservaLista = (uid, quandoCambia, quandoFallisce) =>
	onSnapshot(
		documento(uid),
		(istantanea) => quandoCambia(istantanea.data()?.titoli ?? []),
		(errore) => quandoFallisce?.(errore),
	);

export const salvaLista = (uid, titoli) =>
	setDoc(documento(uid), { titoli: titoli.map(perLaLista) });

// Firestore mette il motivo in errore.code, come fa l'autenticazione, ma con
// nomi senza il prefisso 'auth/'. Qui diventano frasi leggibili
const MESSAGGI = {
	'permission-denied':
		'Il servizio ha rifiutato la richiesta. Prova a uscire e rientrare.',
	unauthenticated: 'La sessione e\u2019 scaduta: rientra per salvare la lista.',
	unavailable:
		'Il servizio non risponde. Controlla la connessione e riprova.',
	'resource-exhausted': 'Troppe richieste in poco tempo. Riprova fra poco.',
};

export const messaggioLista = (errore) =>
	MESSAGGI[errore?.code] || 'Non sono riuscito ad aggiornare la lista.';
