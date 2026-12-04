import { Component } from 'react';
import './App.css';
import GenresBar from './components/fixedComponents/GenresBar.jsx';
import MyFooter from './components/fixedComponents/MyFooter.jsx';
import MyNav from './components/fixedComponents/MyNav.jsx';
import Hero from './components/Hero.jsx';
import MovieGallery from './components/MovieGallery.jsx';

class App extends Component {
	state = {
		query: '',
	};

	cerca = (testo) => this.setState({ query: testo });

	render() {
		const { query } = this.state;

		return (
			<>
				<MyNav onSearch={this.cerca} />
				<GenresBar />

				{query ? (
					<MovieGallery title={`Risultati per "${query}"`} query={query} />
				) : (
					<>
						<Hero />
						<MovieGallery title='Harry Potter' query='harry potter' />
						<MovieGallery title='Avengers' query='avengers' />
						<MovieGallery title='Star Wars' query='star wars' />
					</>
				)}

				<MyFooter />
			</>
		);
	}
}

export default App;
