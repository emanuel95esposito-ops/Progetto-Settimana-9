import { Component } from 'react';
import { Button, Ratio, Spinner } from 'react-bootstrap';
import { FaExternalLinkAlt, FaYoutube } from 'react-icons/fa';
import { tmdbUrl } from '../config.js';

const scegliTrailer = (video) => {
	const youtube = video.filter(
		(v) => v.site === 'YouTube' && (v.type === 'Trailer' || v.type === 'Teaser'),
	);

	return (
		youtube.find((v) => v.iso_639_1 === 'it' && v.official) ||
        youtube.find((v) => v.official) ||
		youtube.find((v) => v.iso_639_1 === 'it') ||
		youtube[0] ||
		null
	);
};

class MovieTrailer extends Component {
	state = {
		trailer: null,
		isLoading: true,
	};

	controller = null;

	getTrailer = async () => {
		this.controller?.abort();
		this.controller = new AbortController();
		const { signal } = this.controller;

		try {
			const response = await fetch(
				tmdbUrl(`/movie/${this.props.movieId}`, {
					append_to_response: 'videos',
					include_video_language: 'it,en',
				}),
				{ signal },
			);
			if (!response.ok) {
				throw new Error(`HTTP ${response.status}`);
			}
			const data = await response.json();
			this.setState({ trailer: scegliTrailer(data.videos?.results || []) });
		} catch (err) {
			if (err.name !== 'AbortError') {
				this.setState({ trailer: null });
			}
		} finally {
			if (!signal.aborted) {
				this.setState({ isLoading: false });
			}
		}
	};

	componentDidMount() {
		this.getTrailer();
	}

	componentWillUnmount() {
		this.controller?.abort();
	}

	render() {
		const { trailer, isLoading } = this.state;
		const { title, year } = this.props;

		if (isLoading) {
			return (
				<Spinner animation='border' variant='light' size='sm' role='status'>
					<span className='visually-hidden'>Caricamento del trailer...</span>
				</Spinner>
			);
		}

		if (!trailer) {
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
					src={`https://www.youtube-nocookie.com/embed/${trailer.key}?autoplay=1&rel=0`}
					title={`Trailer di ${title}`}
					allow='autoplay; encrypted-media; fullscreen; picture-in-picture'
					allowFullScreen
					className='rounded'
				/>
			</Ratio>
		);
	}
}

export default MovieTrailer;