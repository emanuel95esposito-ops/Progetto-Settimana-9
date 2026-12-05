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
	const larghezza = window.innerWidth;

	// la vista larga ha bisogno di uno scalino in piu': con tre colonne
	// fisse oltre i 992px la copertina cresce finche' non esce dallo schermo
	if (larga) {
		if (larghezza < 576) {
			return 2;
		}
		if (larghezza < 992) {
			return 3;
		}
		if (larghezza < 1400) {
			return 4;
		}
		return 5;
	}

	if (larghezza < 576) {
		return 3;
	}
	if (larghezza < 992) {
		return 4;
	}
	return 6;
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
		paginaOmdb: 1,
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

	// OMDb numera le pagine da 1 e ne restituisce dieci titoli ciascuna.
	// 'Response: False' vuol dire 'non c'e' niente qui', non e' un errore di rete
	chiediPagina = async (pagina, signal) => {
		const response = await fetch(
			omdbUrl({ s: this.props.query, page: pagina }),
			{ signal },
		);
		if (!response.ok) {
			throw new Error(`HTTP ${response.status}`);
		}
		const data = await response.json();
		return data.Response === 'False' ? null : data;
	};

	// le schede arrivano dopo i poster: l'hover non deve aspettare la rete
	caricaSchede = async (titoli) => {
		const nuove = {};
		await Promise.all(
			titoli.map(async (film) => {
				try {
					nuove[film.imdbID] = await getScheda(film.imdbID);
				} catch {
					nuove[film.imdbID] = null;
				}
			}),
		);
		this.setState((prev) => ({ schede: { ...prev.schede, ...nuove } }));
	};

	// una ricerca per titolo: la prima pagina subito, le altre quando servono
	getRicerca = async (signal) => {
		const data = await this.chiediPagina(1, signal);

		if (!data) {
			this.setState({ grezzi: [], movies: [], schede: {}, totale: 0 });
			return;
		}

		this.setState({
			grezzi: [],
			movies: data.Search,
			schede: {},
			totale: Number(data.totalResults) || data.Search.length,
			paginaOmdb: 1,
		});

		await this.caricaSchede(data.Search);
	};

	// la lista arriva gia' pronta da Firestore: non c'e' niente da cercare,
	// servono solo le schede del pannello che compare sopra la copertina.
	// Le schede gia' caricate restano: togliere un titolo non le butta via
	mostraLista = async () => {
		const titoli = this.props.titoli ?? [];

		this.setState((prev) => ({
			grezzi: [],
			movies: titoli,
			totale: titoli.length,
			// togliendo titoli la striscia si accorcia: se ero sull'ultima
			// schermata e non esiste piu', torno a quella che esiste
			pagina: Math.min(
				prev.pagina,
				Math.max(0, Math.ceil(titoli.length / prev.perSchermata) - 1),
			),
		}));

		await this.caricaSchede(titoli);
	};

	getMovies = async () => {
		this.controller?.abort();
		this.controller = new AbortController();
		const { signal } = this.controller;

		this.setState({ isLoading: true, error: null, pagina: 0 });

		try {
			if (this.props.titoli) {
				await this.mostraLista();
			} else if (this.props.sezione) {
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

	// la pagina successiva di OMDb: dieci titoli in piu' in coda alla striscia
	caricaProssimaPagina = async () => {
		const prossima = this.state.paginaOmdb + 1;

		this.setState({ caricandoAltri: true });
		try {
			const data = await this.chiediPagina(prossima, this.controller?.signal);

			// OMDb dichiara piu' risultati di quanti ne sappia servire:
			// correggo il totale invece di promettere titoli che non arriveranno
			if (!data) {
				this.setState((prev) => ({ totale: prev.movies.length }));
				return;
			}

			this.setState((prev) => {
				// lo stesso imdbID puo' ricomparire su due pagine, e due key
				// uguali in React sono un guaio
				const visti = new Set(prev.movies.map((film) => film.imdbID));
				const nuovi = data.Search.filter((film) => !visti.has(film.imdbID));
				return {
					movies: [...prev.movies, ...nuovi],
					paginaOmdb: prossima,
				};
			});
			await this.caricaSchede(data.Search);
		} catch (err) {
			// ricerca cambiata mentre caricavo: questi titoli non servono piu'
			if (err.name !== 'AbortError') {
				throw err;
			}
		} finally {
			this.setState({ caricandoAltri: false });
		}
	};

	avanti = async () => {
		const { pagina, perSchermata, movies, grezzi, risolti, totale } =
			this.state;

		// la schermata che sto per mostrare deve avere i suoi titoli pronti
		if ((pagina + 2) * perSchermata > movies.length) {
			if (this.props.sezione) {
				if (risolti < grezzi.length) {
					await this.risolviProssimoGruppo();
				}
			} else if (movies.length < totale) {
				await this.caricaProssimaPagina();
			}
		}

		// avanzo solo se la schermata successiva ha almeno una copertina
		this.setState((prev) => ({
			pagina:
				(pagina + 1) * prev.perSchermata < prev.movies.length
					? pagina + 1
					: pagina,
		}));
	};

	indietro = () => this.setState({ pagina: Math.max(0, this.state.pagina - 1) });

	// il conteggio ha senso solo dopo una ricerca: accanto al titolo di una
	// sezione non risponde a nessuna domanda
	testoConteggio = () => {
		const { totale, movies } = this.state;

		if (this.props.sezione || this.props.titoli) {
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
		// la lista cambia mentre la guardo: aggiorno la striscia e basta,
		// senza rimettere la rotella di caricamento
		if (prevProps.titoli !== this.props.titoli) {
			this.mostraLista();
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
			totale,
			isLoading,
			caricandoAltri,
			error,
		} = this.state;

		// quanti titoli posso ancora aggiungere: i grezzi non risolti in una
		// sezione, le pagine OMDb non ancora chieste in una ricerca
		const daVenire = this.props.sezione
			? grezzi.length - risolti
			: Math.max(0, (totale || 0) - movies.length);
		const puoAvanzare = (pagina + 1) * perSchermata < movies.length + daVenire;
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

				{!isLoading && !error && this.props.titoli && movies.length === 0 && (
					<p className='text-secondary'>
						La tua lista e&rsquo; vuota: aggiungi un titolo col{' '}
						<strong>+</strong> che compare sopra la copertina.
					</p>
				)}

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
										onLista={this.props.onLista}
										nellaLista={this.props.inLista?.has(movie.imdbID)}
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
