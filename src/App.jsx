import { Component } from 'react';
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
class App extends Component {
	state = {
		vista: 'fitta',
		utente: null,
		accesso: null,
		titoli: [],
		erroreLista: null,
	};

	smettiDiOsservare = null;
	smettiDiOsservareLista = null;

	aggiornaLista = (titoli) => this.setState({ titoli, erroreLista: null });

	erroreDiLista = (errore) =>
		this.setState({ erroreLista: messaggioLista(errore) });

	chiudiErroreLista = () => this.setState({ erroreLista: null });

	// Firebase dice da solo chi e' collegato, al primo caricamento e a ogni
	// cambio: non c'e' niente da chiedere e niente da rileggere dal browser.
	// Passando tutto da qui, la lista si attacca e si stacca con l'utente
	aggiornaUtente = (utente) => {
		this.smettiDiOsservareLista?.();
		this.smettiDiOsservareLista = null;

		if (utente) {
			this.smettiDiOsservareLista = osservaLista(
				utente.id,
				this.aggiornaLista,
				this.erroreDiLista,
			);
			this.setState({ utente });
		} else {
			this.setState({ utente: null, titoli: [], erroreLista: null });
		}
	};

	componentDidMount() {
		this.smettiDiOsservare = osservaUtente(this.aggiornaUtente);
	}

	componentWillUnmount() {
		this.smettiDiOsservare?.();
		this.smettiDiOsservareLista?.();
	}

	cambiaVista = (vista) => this.setState({ vista });

	// 'accedi' o 'registrati': il menu dice da quale dei due partire,
	// e lo stesso metodo serve al collegamento che passa da uno all'altro
	apriAccesso = (modo) => this.setState({ accesso: modo });
	chiudiAccesso = () => this.setState({ accesso: null });
	esci = () => logout();

	// Firestore rimanda indietro la lista aggiornata da solo, quindi non
	// tocco lo stato qui: scrivo e aspetto l'istantanea
	cambiaLista = (movie) => {
		const { utente, titoli } = this.state;
		if (!utente) {
			return;
		}

		const presente = titoli.some((t) => t.imdbID === movie.imdbID);
		const nuovi = presente
			? titoli.filter((t) => t.imdbID !== movie.imdbID)
			: [...titoli, movie];

		this.setState({ erroreLista: null });

		// setDoc restituisce una promessa: se la scrittura viene rifiutata
		// Firestore rimette la lista com'era e qui lo dico a chi guarda,
		// altrimenti il bottone sembrerebbe semplicemente non funzionare
		salvaLista(utente.id, nuovi).catch(this.erroreDiLista);
	};

	render() {
		const { vista, utente, accesso, titoli, erroreLista } = this.state;

		// le passo a ogni galleria: la card deve sapere se il titolo c'e' gia'
		const idsLista = new Set(titoli.map((t) => t.imdbID));
		const perLaLista = utente
			? { onLista: this.cambiaLista, inLista: idsLista }
			: {};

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
								onAccedi={this.apriAccesso}
								onEsci={this.esci}
								vista={vista}
								onVista={this.cambiaVista}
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
									onAccedi={this.apriAccesso}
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
						onClose={this.chiudiErroreLista}
						className='avviso-lista'
					>
						{erroreLista}
					</Alert>
				)}

				<AuthModal
					modo={accesso}
					onCambiaModo={this.apriAccesso}
					onHide={this.chiudiAccesso}
				/>
			</>
		);
	}
}

export default App;
