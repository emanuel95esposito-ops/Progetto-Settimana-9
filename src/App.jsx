import { Component } from 'react';
import { Alert } from 'react-bootstrap';
import { Route, Routes } from 'react-router-dom';
import './App.css';
import GenresBar from './components/fixedComponents/GenresBar.jsx';
import MyFooter from './components/fixedComponents/MyFooter.jsx';
import MyNav from './components/fixedComponents/MyNav.jsx';
import AuthModal from './auth/AuthModal.jsx';
import { logout, osservaUtente } from './auth/auth.js';
import { messaggioLista, osservaLista, salvaLista } from './auth/lista.js';
import Genere from './pages/Genere.jsx';
import Home from './pages/Home.jsx';
import Kids from './pages/Kids.jsx';
import MiaLista from './pages/MiaLista.jsx';
import NonTrovata from './pages/NonTrovata.jsx';
import Ricerca from './pages/Ricerca.jsx';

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
				<MyNav
					utente={utente}
					onAccedi={this.apriAccesso}
					onEsci={this.esci}
				/>
				<GenresBar vista={vista} onVista={this.cambiaVista} />

				{/* una sola rotta vince, la prima che combacia. '*' sta in fondo
				    e raccoglie tutto quello che non ha trovato posto sopra */}
				<Routes>
					<Route path='/' element={<Home {...comuni} />} />
					<Route path='/cerca' element={<Ricerca {...comuni} />} />
					<Route path='/genere/:slug' element={<Genere {...comuni} />} />
					<Route path='/kids' element={<Kids {...comuni} />} />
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

				<MyFooter />
			</>
		);
	}
}

export default App;
