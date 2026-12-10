import { useEffect, useState } from 'react';
import { Alert, Badge, Col, Row, Spinner } from 'react-bootstrap';
import { getDettaglio, valido } from '../data/dettagli.js';

const MovieDetails = ({ movieId }) => {
	const [dettaglio, setDettaglio] = useState(null);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		const controller = new AbortController();

		const getDetails = async () => {
			setIsLoading(true);
			setError(null);

			try {
				const data = await getDettaglio(movieId, controller.signal);
				setDettaglio(data);
			} catch (err) {
				if (err.name !== 'AbortError') {
					setError(err.message);
				}
			} finally {
				if (!controller.signal.aborted) {
					setIsLoading(false);
				}
			}
		};

		getDetails();

		return () => controller.abort();
	}, [movieId]);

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
};

export default MovieDetails;
