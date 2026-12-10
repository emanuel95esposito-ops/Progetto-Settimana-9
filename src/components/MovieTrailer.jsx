import { useEffect, useState } from 'react';
import { Button, Ratio, Spinner } from 'react-bootstrap';
import { FaExternalLinkAlt, FaYoutube } from 'react-icons/fa';
import { getScheda } from '../data/dettagli.js';

const MovieTrailer = ({ movieId, title, year }) => {
	const [trailerKey, setTrailerKey] = useState(null);
	const [isLoading, setIsLoading] = useState(true);

	// la chiave del video sta gia' nella scheda che la galleria ha precaricato:
	// quasi sempre questa chiamata non tocca la rete
	useEffect(() => {
		let annullato = false;

		const getTrailer = async () => {
			setIsLoading(true);
			try {
				const scheda = await getScheda(movieId);
				if (!annullato) {
					setTrailerKey(scheda.trailerKey);
				}
			} catch {
				if (!annullato) {
					setTrailerKey(null);
				}
			} finally {
				if (!annullato) {
					setIsLoading(false);
				}
			}
		};

		getTrailer();

		return () => {
			annullato = true;
		};
	}, [movieId]);

	if (isLoading) {
		return (
			<Spinner animation='border' variant='light' size='sm' role='status'>
				<span className='visually-hidden'>Caricamento del trailer...</span>
			</Spinner>
		);
	}

	if (!trailerKey) {
		return (
			<Button
				variant='netflix'
				size='sm'
				className='mb-3 d-inline-flex align-items-center gap-2'
				href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
					`${title} ${year} trailer`,
				)}`}
				target='_blank'
				rel='noreferrer'
				title='Apre la ricerca su YouTube in una nuova scheda'
			>
				<FaYoutube />
				Cerca il trailer su YouTube
				<FaExternalLinkAlt size={11} />
				<span className='visually-hidden'>(si apre in una nuova scheda)</span>
			</Button>
		);
	}

	return (
		<Ratio aspectRatio='16x9' className='mb-3'>
			<iframe
				src={`https://www.youtube-nocookie.com/embed/${trailerKey}?autoplay=1&rel=0`}
				title={`Trailer di ${title}`}
				allow='autoplay; encrypted-media; fullscreen; picture-in-picture'
				allowFullScreen
			></iframe>
		</Ratio>
	);
};

export default MovieTrailer;
