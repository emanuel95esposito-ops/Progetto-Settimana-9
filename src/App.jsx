import { Component } from 'react';
import { Alert } from 'react-bootstrap';
import './App.css';
import GenresBar from './components/fixedComponents/GenresBar.jsx';
import MyFooter from './components/fixedComponents/MyFooter.jsx';
import MyNav from './components/fixedComponents/MyNav.jsx';
import Hero from './components/Hero.jsx';
import MovieGallery from './components/MovieGallery.jsx';
import AuthModal from './auth/AuthModal.jsx';
import { logout, osservaUtente } from './auth/auth.js';
import { messaggioLista, osservaLista, salvaLista } from './auth/lista.js';
import { sezioneKids, sezioniHome } from './data/sezioni.js';

class App extends Component {
	state = {
		query: '',
		sezione: null,
		vista: 'fitta',
		utente: null,
		accesso: null,
		titoli: [],
		vediLista: false,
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
			this.setState({
				utente: null,
				titoli: [],
				vediLista: false,
				erroreLista: null,
			});
		}
	};

	componentDidMount() {
		this.smettiDiOsservare = osservaUtente(this.aggiornaUtente);
	}

	componentWillUnmount() {
		this.smettiDiOsservare?.();
		this.smettiDiOsservareLista?.();
	}

	// ricerca, genere e lista si escludono: a schermo c'e' sempre una cosa sola
	cerca = (testo) =>
		this.setState({ query: testo, sezione: null, vediLista: false });
	scegliSezione = (sezione) =>
		this.setState({ sezione, query: '', vediLista: false });
	tornaAllaHome = () =>
		this.setState({ query: '', sezione: null, vediLista: false });
	cambiaVista = (vista) => this.setState({ vista });

	// 'accedi' o 'registrati': il menu dice da quale dei due partire,
	// e lo stesso metodo serve al collegamento che passa da uno all'altro
	apriAccesso = (modo) => this.setState({ accesso: modo });
	chiudiAccesso = () => this.setState({ accesso: null });
	esci = () => logout();

	// senza un utente non esiste una lista: la voce del menu porta all'accesso
	vaiAllaLista = () =>
		this.state.utente
			? this.setState({ vediLista: true, query: '', sezione: null })
			: this.apriAccesso('accedi');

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
		const {
			query,
			sezione,
			vista,
			utente,
			accesso,
			titoli,
			vediLista,
			erroreLista,
		} = this.state;

		// le passo a ogni galleria: la card deve sapere se il titolo c'e' gia'
		const idsLista = new Set(titoli.map((t) => t.imdbID));
		const perLaLista = utente
			? { onLista: this.cambiaLista, inLista: idsLista }
			: {};

		return (
			<>
				<MyNav
					onSearch={this.cerca}
					onHome={this.tornaAllaHome}
					onKids={() => this.scegliSezione(sezioneKids)}
					onMiaLista={this.vaiAllaLista}
					utente={utente}
					onAccedi={this.apriAccesso}
					onEsci={this.esci}
				/>
				<GenresBar
					sezione={sezione}
					onGenere={this.scegliSezione}
					vista={vista}
					onVista={this.cambiaVista}
				/>

				{query && (
					<MovieGallery
						title={`Risultati per "${query}"`}
						query={query}
						vista={vista}
						{...perLaLista}
					/>
				)}

				{!query && sezione && (
					<MovieGallery
						title={sezione.titolo}
						sezione={sezione}
						vista={vista}
						{...perLaLista}
					/>
				)}

				{!query && !sezione && vediLista && (
					<MovieGallery
						title='La mia lista'
						titoli={titoli}
						vista={vista}
						{...perLaLista}
					/>
				)}

				{!query && !sezione && !vediLista && (
					<>
						<Hero />
						{sezioniHome.map((sezioneHome) => (
							<MovieGallery
								key={sezioneHome.titolo}
								title={sezioneHome.titolo}
								sezione={sezioneHome}
								vista={vista}
								{...perLaLista}
							/>
						))}
					</>
				)}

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
