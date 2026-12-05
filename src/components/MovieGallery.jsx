import { Component } from 'react';
import { Alert, Button, Container, Spinner } from 'react-bootstrap';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { omdbUrl } from '../data/config.js';
import { getListaGenere, getScheda, risolviTitoli } from '../data/dettagli.js';
import SingleMovie from './SingleMovie.jsx';

// quanti titoli chiedo a TMDB per volta: una schermata piena di copertine
const PER_GRUPPO = 6;

// quante copertine stanno in una schermata: dipende dalla larghezza
// e dalla vista scelta. e' l'unica fonte del numero, il CSS lo riceve
// come variabile invece di ricalcolarlo con i propri breakpoint
const quantePerSchermata = (larga) => {
	if (window.innerWidth < 768) {
		return larga ? 2 : 3;
	}
	if (window.innerWidth < 992) {
		return larga ? 3 : 4;
	}
	return larga ? 3 : 6;
};

// la prima e l'ultima copertina di ogni schermata crescono verso l'interno:
// con l'origine al centro uscirebbero dalla pista e verrebbero tagliate
const origineDi = (indice, perSchermata) => {
	const posizione = indice % perSchermata;
	if (posizione === 0) {
		return 'left center';
	}
	if (posizione === perSchermata - 1) {
		return 'right center';
	}
	return 'center';
};

class MovieGallery extends Component {
	state = {
		grezzi: [],
		risolti: 0,
		movies: [],
		schede: {},
		totale: null,
		pagina: 0,
		perSchermata: quantePerSchermata(this.props.vista === 'larga'),
		isLoading: true,
		caricandoAltri: false,
		error: null,
	};

	controller = null;

	// una sezione per genere: prima la lista, poi i dettagli del primo gruppo
	getSezione = async () => {
		const { tipo, genere } = this.props.sezione;
		const grezzi = await getListaGenere(tipo, genere);
		const { movies, schede } = await risolviTitoli(
			tipo,
			grezzi.slice(0, PER_GRUPPO),
		);

		this.setState({
			grezzi,
			risolti: Math.min(PER_GRUPPO, grezzi.length),
			movies,
			schede,
			totale: grezzi.length,
		});
	};

	// una ricerca per titolo: OMDb restituisce una pagina sola di risultati
	getRicerca = async (signal) => {
		const response = await fetch(omdbUrl({ s: this.props.query }), { signal });
		if (!response.ok) {
			throw new Error(`HTTP ${response.status}`);
		}
		const data = await response.json();

		// OMDb risponde 'Movie not found!' quando semplicemente non c'e' nulla:
		// e' un risultato vuoto, non un errore da mostrare in rosso
		if (data.Response === 'False') {
			this.setState({ grezzi: [], movies: [], schede: {}, totale: 0 });
			return;
		}

		const trovati = data.Search;
		this.setState({
			grezzi: [],
			movies: trovati,
			totale: Number(data.totalResults) || trovati.length,
		});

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
	};

	getMovies = async () => {
		this.controller?.abort();
		this.controller = new AbortController();
		const { signal } = this.controller;

		this.setState({ isLoading: true, error: null, pagina: 0 });

		try {
			if (this.props.sezione) {
				await this.getSezione();
			} else {
				await this.getRicerca(signal);
			}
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

	// i titoli oltre il primo gruppo si chiedono solo quando servono davvero
	risolviProssimoGruppo = async () => {
		const { grezzi, risolti, movies, schede } = this.state;
		const prossimi = grezzi.slice(risolti, risolti + PER_GRUPPO);
		if (prossimi.length === 0) {
			return;
		}

		this.setState({ caricandoAltri: true });
		try {
			const nuovi = await risolviTitoli(this.props.sezione.tipo, prossimi);
			this.setState({
				movies: [...movies, ...nuovi.movies],
				schede: { ...schede, ...nuovi.schede },
				risolti: risolti + prossimi.length,
			});
		} finally {
			this.setState({ caricandoAltri: false });
		}
	};

	avanti = async () => {
		const { pagina, perSchermata, movies, grezzi, risolti } = this.state;

		// la schermata che sto per mostrare deve avere i suoi titoli pronti
		const serviranno = (pagina + 2) * perSchermata;
		if (serviranno > movies.length && risolti < grezzi.length) {
			await this.risolviProssimoGruppo();
		}
		this.setState({ pagina: pagina + 1 });
	};

	indietro = () => this.setState({ pagina: Math.max(0, this.state.pagina - 1) });

	// il conteggio ha senso solo dopo una ricerca: accanto al titolo di una
	// sezione non risponde a nessuna domanda. e OMDb restituisce una pagina
	// sola di dieci titoli su migliaia trovati, quindi dire '1407 risultati'
	// sopra dieci copertine sarebbe una bugia
	testoConteggio = () => {
		const { totale, movies } = this.state;

		if (this.props.sezione) {
			return null;
		}
		if (totale === 0) {
			return 'nessun risultato';
		}
		if (totale > movies.length) {
			return `${movies.length} dei ${totale} trovati`;
		}
		return `${totale} ${totale === 1 ? 'risultato' : 'risultati'}`;
	};

	// cambiando larghezza cambiano le copertine per schermata, quindi
	// la pagina corrente non vorrebbe piu' dire la stessa cosa
	aggiornaSchermata = () => {
		const perSchermata = quantePerSchermata(this.props.vista === 'larga');
		if (perSchermata !== this.state.perSchermata) {
			this.setState({ perSchermata, pagina: 0 });
		}
	};

	componentDidMount() {
		this.getMovies();
		window.addEventListener('resize', this.aggiornaSchermata);
	}

	componentDidUpdate(prevProps) {
		if (
			prevProps.query !== this.props.query ||
			prevProps.sezione !== this.props.sezione
		) {
			this.getMovies();
		}
		if (prevProps.vista !== this.props.vista) {
			this.aggiornaSchermata();
		}
	}

	componentWillUnmount() {
		this.controller?.abort();
		window.removeEventListener('resize', this.aggiornaSchermata);
	}

	render() {
		const {
			movies,
			schede,
			pagina,
			perSchermata,
			grezzi,
			risolti,
			isLoading,
			caricandoAltri,
			error,
		} = this.state;

		const daRisolvere = grezzi.length - risolti;
		const puoAvanzare = (pagina + 1) * perSchermata < movies.length + daRisolvere;
		const conteggio = isLoading || error ? null : this.testoConteggio();

		return (
			<Container fluid as='section' className='mb-4'>
				<div className='d-flex align-items-baseline gap-2'>
					<h2 className='h5 mb-2'>{this.props.title}</h2>
					{conteggio && (
						<span className='text-secondary small'>{conteggio}</span>
					)}
				</div>

				{isLoading && (
					<Spinner animation='border' variant='light' role='status'>
						<span className='visually-hidden'>Caricamento...</span>
					</Spinner>
				)}

				{error && <Alert variant='danger'>Errore: {error}</Alert>}

				{!isLoading && !error && movies.length > 0 && (
					<div className='pista' style={{ '--per-schermata': perSchermata }}>
						<div
							className='striscia'
							style={{ transform: `translateX(-${pagina * 100}%)` }}
						>
							{movies.map((movie, indice) => (
								<div className='posto' key={movie.imdbID}>
									<SingleMovie
										movie={movie}
										scheda={schede[movie.imdbID]}
										origine={origineDi(indice, perSchermata)}
									/>
								</div>
							))}
						</div>

						{pagina > 0 && (
							<Button
								className='freccia freccia-sx'
								onClick={this.indietro}
								aria-label='Titoli precedenti'
							>
								<FaChevronLeft />
							</Button>
						)}

						{puoAvanzare && (
							<Button
								className='freccia freccia-dx'
								onClick={this.avanti}
								disabled={caricandoAltri}
								aria-label='Altri titoli'
							>
								<FaChevronRight />
							</Button>
						)}
					</div>
				)}
			</Container>
		);
	}
}

export default MovieGallery;
