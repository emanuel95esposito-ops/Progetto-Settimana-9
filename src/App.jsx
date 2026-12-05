import { Component } from 'react';
import './App.css';
import GenresBar from './components/fixedComponents/GenresBar.jsx';
import MyFooter from './components/fixedComponents/MyFooter.jsx';
import MyNav from './components/fixedComponents/MyNav.jsx';
import Hero from './components/Hero.jsx';
import MovieGallery from './components/MovieGallery.jsx';
import AuthModal from './auth/AuthModal.jsx';
import { logout, osservaUtente } from './auth/auth.js';
import { sezioneKids, sezioniHome } from './data/sezioni.js';

class App extends Component {
	state = {
		query: '',
		sezione: null,
		vista: 'fitta',
		utente: null,
		accesso: null,
	};

	smettiDiOsservare = null;

	// Firebase dice da solo chi e' collegato, al primo caricamento e a ogni
	// cambio: non c'e' niente da chiedere e niente da rileggere dal browser
	aggiornaUtente = (utente) => this.setState({ utente });

	componentDidMount() {
		this.smettiDiOsservare = osservaUtente(this.aggiornaUtente);
	}

	componentWillUnmount() {
		this.smettiDiOsservare?.();
	}

	// ricerca e genere si escludono: a schermo c'e' sempre una cosa sola
	cerca = (testo) => this.setState({ query: testo, sezione: null });
	scegliSezione = (sezione) => this.setState({ sezione, query: '' });
	tornaAllaHome = () => this.setState({ query: '', sezione: null });
	cambiaVista = (vista) => this.setState({ vista });

	// 'accedi' o 'registrati': il menu dice da quale dei due partire,
	// e lo stesso metodo serve al collegamento che passa da uno all'altro
	apriAccesso = (modo) => this.setState({ accesso: modo });
	chiudiAccesso = () => this.setState({ accesso: null });
	esci = () => logout();

	render() {
		const { query, sezione, vista, utente, accesso } = this.state;

		return (
			<>
				<MyNav
					onSearch={this.cerca}
					onHome={this.tornaAllaHome}
					onKids={() => this.scegliSezione(sezioneKids)}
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
					/>
				)}

				{!query && sezione && (
					<MovieGallery
						title={sezione.titolo}
						sezione={sezione}
						vista={vista}
					/>
				)}

				{!query && !sezione && (
					<>
						<Hero />
						{sezioniHome.map((sezioneHome) => (
							<MovieGallery
								key={sezioneHome.titolo}
								title={sezioneHome.titolo}
								sezione={sezioneHome}
								vista={vista}
							/>
						))}
					</>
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
