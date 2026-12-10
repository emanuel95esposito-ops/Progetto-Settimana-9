import { useEffect, useState } from 'react';
import { Button, Container } from 'react-bootstrap';
import { FaInfoCircle, FaPlay } from 'react-icons/fa';
import { Link } from 'react-router';
import { tmdbImg } from '../data/config.js';
import { getInEvidenza } from '../data/dettagli.js';
import MovieModal from './MovieModal.jsx';

const Hero = () => {
	const [titolo, setTitolo] = useState(null);
	const [modale, setModale] = useState(false);

	useEffect(() => {
		let annullato = false;

		const carica = async () => {
			try {
				const trovato = await getInEvidenza();
				if (!annullato) {
					setTitolo(trovato);
				}
			} catch {
				if (!annullato) {
					setTitolo(null);
				}
			}
		};

		carica();

		return () => {
			annullato = true;
		};
	}, []);

	if (!titolo) {
		return null;
	}

	const nome = titolo.title || titolo.name;
	const uscita = titolo.release_date || titolo.first_air_date || '';

	return (
		<section
			className='hero'
			style={{
				backgroundImage: `url(${tmdbImg(titolo.backdrop_path, 'w1280')})`,
			}}
		>
			<div className='hero-velo'>
				<Container fluid>
					<h1 className='display-5 fw-bold mb-2'>{nome}</h1>

					<p className='text-secondary small mb-2'>
						{uscita.slice(0, 4)} ·{' '}
						{titolo.media_type === 'tv' ? 'Serie' : 'Film'}
						{titolo.vote_average > 0 &&
							` · ${Math.round(titolo.vote_average * 10) / 10}/10`}
					</p>

					<p className='hero-trama mb-3'>{titolo.overview}</p>

					<div className='d-flex gap-2'>
						{titolo.trailerKey && titolo.imdbID && (
							<Button
								as={Link}
								to={`/guarda/${titolo.imdbID}`}
								variant='light'
								className='d-inline-flex align-items-center gap-2'
							>
								<FaPlay />
								Riproduci
							</Button>
						)}

						{titolo.imdbID && (
							<Button
								variant='secondary'
								className='d-inline-flex align-items-center gap-2'
								onClick={() => setModale(true)}
							>
								<FaInfoCircle />
								Altre info
							</Button>
						)}
					</div>
				</Container>
			</div>

			{titolo.imdbID && (
				<MovieModal
					movieId={titolo.imdbID}
					title={nome}
					year={uscita.slice(0, 4)}
					show={modale}
					onHide={() => setModale(false)}
				/>
			)}
		</section>
	);
};

export default Hero;