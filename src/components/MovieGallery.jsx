import { Component } from 'react';
import { Alert, Col, Container, Row, Spinner } from 'react-bootstrap';
import { checkOmdb, omdbUrl } from '../data/config.js';
import { getScheda } from '../data/dettagli.js';
import SingleMovie from './SingleMovie.jsx';

class MovieGallery extends Component {
	state = {
		movies: [],
		schede: {},
		isLoading: true,
		error: null,
	};

	controller = null;

	getMovies = async () => {
		this.controller?.abort();
		this.controller = new AbortController();
		const { signal } = this.controller;

		this.setState({ isLoading: true, error: null });

		try {
			const response = await fetch(omdbUrl({ s: this.props.query }), {
				signal,
			});
			if (!response.ok) {
				throw new Error(`HTTP ${response.status}`);
			}
			const data = checkOmdb(await response.json());
			const trovati = data.Search.slice(0, 6);
			this.setState({ movies: trovati });

			// le schede arrivano dopo i poster: l'hover non deve aspettare la rete
			const schede = {};
			await Promise.all(
				trovati.map(async (film) => {
					try {
						schede[film.imdbID] = await getScheda(film.imdbID);
					} catch {
						schede[film.imdbID] = null;
					}
				}),
			);
			this.setState({ schede });
		} catch (err) {
			if (err.name !== 'AbortError') {
				this.setState({ error: err.message });
			}
		} finally {
			if (!signal.aborted) {
				this.setState({ isLoading: false });
			}
		}
	};

	componentDidMount() {
		this.getMovies();
	}

	componentDidUpdate(prevProps) {
		if (prevProps.query !== this.props.query) {
			this.getMovies();
		}
	}

	componentWillUnmount() {
		this.controller?.abort();
	}

	render() {
		const { movies, schede, isLoading, error } = this.state;

		return (
			<Container fluid as='section' className='mb-4'>
				<h2 className='h5'>{this.props.title}</h2>

				{isLoading && (
					<Spinner animation='border' variant='light' role='status'>
						<span className='visually-hidden'>Caricamento...</span>
					</Spinner>
				)}

				{error && <Alert variant='danger'>Errore: {error}</Alert>}

				{!isLoading && !error && (
					<Row className='g-2'>
						{movies.map((movie) => (
							<Col xs={6} md={4} lg={2} key={movie.imdbID}>
								<SingleMovie movie={movie} scheda={schede[movie.imdbID]} />
							</Col>
						))}
					</Row>
				)}
			</Container>
		);
	}
}

export default MovieGallery;
