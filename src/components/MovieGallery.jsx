import { Component } from 'react';
import { Alert, Col, Container, Row, Spinner } from 'react-bootstrap';
import { checkOmdb, omdbUrl } from '../config.js';
import SingleMovie from './SingleMovie.jsx';

class MovieGallery extends Component {
	state = {
		movies: [],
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
			this.setState({ movies: data.Search.slice(0, 6) });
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
		const { movies, isLoading, error } = this.state;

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
								<SingleMovie movie={movie} />
							</Col>
						))}
					</Row>
				)}
			</Container>
		);
	}
}

export default MovieGallery;
