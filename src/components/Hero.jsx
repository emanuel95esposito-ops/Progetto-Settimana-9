import { Component } from 'react';
import { Button, Container } from 'react-bootstrap';
import { FaInfoCircle, FaPlay } from 'react-icons/fa';
import { tmdbImg } from '../data/config.js';
import { getInEvidenza } from '../data/dettagli.js';
import MovieModal from './MovieModal.jsx';
import TrailerModal from './TrailerModal.jsx';

class Hero extends Component {
	state = {
		titolo: null,
		riproduci: false,
		modale: false,
	};

	caricaTitolo = async () => {
		try {
			this.setState({ titolo: await getInEvidenza() });
		} catch {
			this.setState({ titolo: null });
		}
	};

	componentDidMount() {
		this.caricaTitolo();
	}

	render() {
		const { titolo, riproduci, modale } = this.state;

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
							{titolo.trailerKey && (
								<Button
									variant='light'
									className='d-inline-flex align-items-center gap-2'
									onClick={() => this.setState({ riproduci: true })}
								>
									<FaPlay />
									Riproduci
								</Button>
							)}

							{titolo.imdbID && (
								<Button
									variant='secondary'
									className='d-inline-flex align-items-center gap-2'
									onClick={() => this.setState({ modale: true })}
								>
									<FaInfoCircle />
									Altre info
								</Button>
							)}
						</div>
					</Container>
				</div>

				{titolo.trailerKey && (
					<TrailerModal
						videoKey={titolo.trailerKey}
						title={nome}
						show={riproduci}
						onHide={() => this.setState({ riproduci: false })}
					/>
				)}

				{titolo.imdbID && (
					<MovieModal
						movieId={titolo.imdbID}
						title={nome}
						year={uscita.slice(0, 4)}
						show={modale}
						onHide={() => this.setState({ modale: false })}
					/>
				)}
			</section>
		);
	}
}

export default Hero;
