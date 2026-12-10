import { useEffect, useRef, useState } from 'react';
import { Alert } from 'react-bootstrap';
import { Route, Routes } from 'react-router';
import './App.css';
import Layout from './components/fixedComponents/Layout.jsx';
import AuthModal from './auth/AuthModal.jsx';
import { logout, osservaUtente } from './auth/auth.js';
import { messaggioLista, osservaLista, salvaLista } from './auth/lista.js';
import { generiFilm, generiTv } from './data/sezioni.js';
import Film from './pages/Film.jsx';
import Genere from './pages/Genere.jsx';
import Home from './pages/Home.jsx';
import Kids from './pages/Kids.jsx';
import MiaLista from './pages/MiaLista.jsx';
import NonTrovata from './pages/NonTrovata.jsx';
import Novita from './pages/Novita.jsx';
import Ricerca from './pages/Ricerca.jsx';
import Serie from './pages/Serie.jsx';
import VecchioGenere from './pages/VecchioGenere.jsx';
import Guarda from './pages/Guarda.jsx';

// App non decide piu' cosa mostrare: quello lo dice l'indirizzo. Qui restano
// la cornice — barra, generi, modale, footer — e i dati che valgono su tutte
// le pagine: chi ha fatto l'accesso, la sua lista e la densita' della griglia
const App = () => {
	const [vista, setVista] = useState('fitta');
	const [utente, setUtente] = useState(null);
	const [accesso, setAccesso] = useState(null);
	const [titoli, setTitoli] = useState([]);
	const [erroreLista, setErroreLista] = useState(null);

	// la funzione che stacca la lista cambia a ogni accesso e a ogni uscita,
	// ma non si vede sullo schermo: non e' stato, e' un ref
	const smettiDiOsservareLista = useRef(null);

	const aggiornaLista = (nuovi) => {
		setTitoli(nuovi);
		setErroreLista(null);
	};

	const erroreDiLista = (errore) => setErroreLista(messaggioLista(errore));

	// Firebase dice da solo chi e' collegato, al primo caricamento e a ogni
	// cambio: non c'e' niente da chiedere e niente da rileggere dal browser.
	// Passando tutto da qui, la lista si attacca e si stacca con l'utente
	useEffect(() => {
		const aggiornaUtente = (nuovo) => {
			smettiDiOsservareLista.current?.();
			smettiDiOsservareLista.current = null;

			if (nuovo) {
				smettiDiOsservareLista.current = osservaLista(
					nuovo.id,
					aggiornaLista,
					erroreDiLista,
				);
				setUtente(nuovo);
			} else {
				setUtente(null);
				setTitoli([]);
				setErroreLista(null);
			}
		};

		const smettiDiOsservare = osservaUtente(aggiornaUtente);

		return () => {
			smettiDiOsservare?.();
			smettiDiOsservareLista.current?.();
		};
	}, []);

	// Firestore rimanda indietro la lista aggiornata da solo, quindi non
	// tocco lo stato qui: scrivo e aspetto l'istantanea
	const cambiaLista = (movie) => {
		if (!utente) {
			return;
		}

		const presente = titoli.some((t) => t.imdbID === movie.imdbID);
		const nuovi = presente
			? titoli.filter((t) => t.imdbID !== movie.imdbID)
			: [...titoli, movie];

		setErroreLista(null);

		// setDoc restituisce una promessa: se la scrittura viene rifiutata
		// Firestore rimette la lista com'era e qui lo dico a chi guarda,
		// altrimenti il bottone sembrerebbe semplicemente non funzionare
		salvaLista(utente.id, nuovi).catch(erroreDiLista);
	};

	// le passo a ogni galleria: la card deve sapere se il titolo c'e' gia'
	const idsLista = new Set(titoli.map((t) => t.imdbID));
	const perLaLista = utente ? { onLista: cambiaLista, inLista: idsLista } : {};

	// le due prop che servono a tutte le pagine, raccolte una volta sola
	const comuni = { vista, perLaLista };

	return (
		<>
			{/* le rotte le ordina il router per specificita', non per ordine
			    di scrittura: '*' vince solo se non combacia nient'altro.
			    La rotta genitore non ha un path, serve soltanto a dare la
			    cornice ai figli; il player sta fuori da lei */}
			<Routes>
				<Route
					element={
						<Layout
							utente={utente}
							onAccedi={setAccesso}
							onEsci={logout}
							vista={vista}
							onVista={setVista}
						/>
					}
				>
					<Route path='/' element={<Home {...comuni} />} />

					<Route path='/serie' element={<Serie {...comuni} />} />
					<Route
						path='/serie/:slug'
						element={<Genere elenco={generiTv} {...comuni} />}
					/>

					<Route path='/film' element={<Film {...comuni} />} />
					<Route
						path='/film/:slug'
						element={<Genere elenco={generiFilm} {...comuni} />}
					/>

					<Route path='/novita' element={<Novita {...comuni} />} />
					<Route path='/cerca' element={<Ricerca {...comuni} />} />
					<Route path='/kids' element={<Kids {...comuni} />} />

					{/* indirizzo della v2.0.0, tenuto vivo: porta a /serie/:slug */}
					<Route path='/genere/:slug' element={<VecchioGenere />} />
					<Route
						path='/lista'
						element={
							<MiaLista
								{...comuni}
								titoli={titoli}
								utente={utente}
								onAccedi={setAccesso}
							/>
						}
					/>
					<Route path='*' element={<NonTrovata />} />
				</Route>

				{/* fuori dal Layout: il player riempie lo schermo da solo */}
				<Route path='/guarda/:id' element={<Guarda />} />
			</Routes>

			{erroreLista && (
				<Alert
					variant='danger'
					dismissible
					onClose={() => setErroreLista(null)}
					className='avviso-lista'
				>
					{erroreLista}
				</Alert>
			)}

			<AuthModal
				modo={accesso}
				onCambiaModo={setAccesso}
				onHide={() => setAccesso(null)}
			/>
		</>
	);
};

export default App;
