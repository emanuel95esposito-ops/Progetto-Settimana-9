import { Component } from 'react';
import { Alert, Badge, Col, Row, Spinner } from 'react-bootstrap';
import { checkOmdb, omdbUrl } from '../config.js';
const valido = (campo) => campo && campo !== 'N/A';
const cacheDettagli = new Map();

class MovieDetails extends Component {
	state = {
		dettaglio: null,
		isLoading: true,
		error: null,
	};

	controller = null;

	getDetails = async () => {
		const { movieId } = this.props;

		if (cacheDettagli.has(movieId)) {
			this.setState({
				dettaglio: cacheDettagli.get(movieId),
				isLoading: false,
			});
			return;
		}

		this.controller?.abort();
		this.controller = new AbortController();
		const { signal } = this.controller;

		this.setState({ isLoading: true, error: null });

		try {
			const response = await fetch(
				omdbUrl({ i: this.props.movieId, plot: 'full' }),
				{ signal },
			);
			if (!response.ok) {
				throw new Error(`HTTP ${response.status}`);
			}
			const data = checkOmdb(await response.json());
			cacheDettagli.set(movieId, data);
			this.setState({ dettaglio: data });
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
		this.getDetails();
	}

	componentWillUnmount() {
		this.controller?.abort();
	}

	render() {
		const { dettaglio, isLoading, error } = this.state;

		if (isLoading) {
			return (
				<Spinner animation='border' variant='light' role='status'>
					<span className='visually-hidden'>Caricamento...</span>
				</Spinner>
			);
		}

		if (error) {
			return <Alert variant='danger'>Errore: {error}</Alert>;
		}

		const generi = valido(dettaglio.Genre) ? dettaglio.Genre.split(', ') : [];

		return (
			<Row className='g-3'>
				<Col xs={4} md={3}>
					{valido(dettaglio.Poster) && (
						<img
							src={dettaglio.Poster}
							alt={dettaglio.Title}
							className='w-100 rounded'
						/>
					)}
				</Col>

				<Col xs={8} md={9}>
					<div className='d-flex flex-wrap align-items-center gap-2 mb-2 small text-white-50'>
						<span>{dettaglio.Year}</span>
						{valido(dettaglio.Runtime) && <span>{dettaglio.Runtime}</span>}
						{valido(dettaglio.Rated) && (
							<Badge bg='secondary'>{dettaglio.Rated}</Badge>
						)}
						{valido(dettaglio.imdbRating) && (
							<span>IMDb {dettaglio.imdbRating}</span>
						)}
					</div>

					<div className='d-flex flex-wrap gap-1 mb-3'>
						{generi.map((genere) => (
							<Badge bg='secondary' key={genere}>
								{genere}
							</Badge>
						))}
					</div>

					<p>{dettaglio.Plot}</p>

					{valido(dettaglio.Actors) && (
						<p className='small mb-1'>
							<span className='text-white-50'>Cast: </span>
							{dettaglio.Actors}
						</p>
					)}

					{valido(dettaglio.Director) && (
						<p className='small mb-0'>
							<span className='text-white-50'>Regia: </span>
							{dettaglio.Director}
						</p>
					)}
				</Col>
			</Row>
		);
	}
}

export default MovieDetails;
