import { Component } from 'react';
import MovieModal from './MovieModal.jsx';

class SingleMovie extends Component {
	state = {
		selected: false,
		locandinaRotta: false,
	};

	apri = () => this.setState({ selected: true });
	chiudi = () => this.setState({ selected: false });

	render() {
		const { movie, scheda, origine } = this.props;
		const { selected, locandinaRotta } = this.state;
		// OMDb a volte restituisce un indirizzo che non esiste piu':
		// l'immagine rotta mostrerebbe il testo alternativo e sfonderebbe la card
		const haLocandina =
			movie.Poster && movie.Poster !== 'N/A' && !locandinaRotta;

		return (
			<>
				<div
					className='card-film'
					style={{ transformOrigin: origine }}
					onClick={this.apri}
				>
					{haLocandina ? (
						<img
							src={movie.Poster}
							alt={movie.Title}
							className='poster w-100'
							onError={() => this.setState({ locandinaRotta: true })}
						/>
					) : (
						<div className='poster w-100 d-flex align-items-center justify-content-center bg-secondary text-center small p-2'>
							{movie.Title}
						</div>
					)}

					<div className='info-hover small'>
						<p className='fw-semibold mb-1 text-truncate'>{movie.Title}</p>
						<p className='text-secondary mb-0'>
							{movie.Year} · {movie.Type === 'series' ? 'Serie' : 'Film'}
							{scheda?.durata ? ` · ${scheda.durata}` : ''}
						</p>
						{scheda?.generi && (
							<p className='text-secondary mb-0 text-truncate'>
								{scheda.generi}
							</p>
						)}
					</div>
				</div>

				<MovieModal
					movieId={movie.imdbID}
					title={movie.Title}
					year={movie.Year}
					show={selected}
					onHide={this.chiudi}
				/>
			</>
		);
	}
}

export default SingleMovie;
