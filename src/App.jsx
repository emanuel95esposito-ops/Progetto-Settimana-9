import { Component } from 'react';
import './App.css';
import GenresBar from './components/fixedComponents/GenresBar.jsx';
import MyFooter from './components/fixedComponents/MyFooter.jsx';
import MyNav from './components/fixedComponents/MyNav.jsx';
import Hero from './components/Hero.jsx';
import MovieGallery from './components/MovieGallery.jsx';
import { sezioneKids, sezioniHome } from './data/sezioni.js';

class App extends Component {
	state = {
		query: '',
		sezione: null,
		vista: 'fitta',
	};

	// ricerca e genere si escludono: a schermo c'e' sempre una cosa sola
	cerca = (testo) => this.setState({ query: testo, sezione: null });
	scegliSezione = (sezione) => this.setState({ sezione, query: '' });
	tornaAllaHome = () => this.setState({ query: '', sezione: null });
	cambiaVista = (vista) => this.setState({ vista });

	render() {
		const { query, sezione, vista } = this.state;

		return (
			<>
				<MyNav
					onSearch={this.cerca}
					onHome={this.tornaAllaHome}
					onKids={() => this.scegliSezione(sezioneKids)}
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

				<MyFooter />
			</>
		);
	}
}

export default App;
