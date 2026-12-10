import { useCallback, useEffect, useRef, useState } from 'react';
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
const quantePerSchermata = (larga, larghezza) => {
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

const MovieGallery = ({
	title,
	query,
	sezione,
	titoli,
	vista,
	onLista,
	inLista,
}) => {
	const [grezzi, setGrezzi] = useState([]);
	const [risolti, setRisolti] = useState(0);
	const [caricati, setCaricati] = useState([]);
	const [totaleCaricato, setTotaleCaricato] = useState(null);
	const [schede, setSchede] = useState({});
	const [paginaOmdb, setPaginaOmdb] = useState(1);
	const [pagina, setPagina] = useState(0);
	const [larghezza, setLarghezza] = useState(window.innerWidth);
	const [isLoading, setIsLoading] = useState(() => Boolean(sezione || query));
	const [caricandoAltri, setCaricandoAltri] = useState(false);
	const [error, setError] = useState(null);

	// la richiesta in corso: serve a 'caricaProssimaPagina', che parte da un
	// clic e non dall'effetto. Non si vede sullo schermo, quindi e' un ref
	const controller = useRef(null);

	// con la prop 'titoli' la striscia e' gia' decisa da chi ci sta sopra:
	// non c'e' niente da scaricare e niente da copiare in uno stato nostro
	const movies = titoli ?? caricati;
	const totale = titoli ? titoli.length : totaleCaricato;

	// non e' uno stato: si ricalcola a ogni disegno dalla larghezza e dalla
	// vista. L'unica cosa da sorvegliare e' la larghezza della finestra
	const perSchermata = quantePerSchermata(vista === 'larga', larghezza);

	// le schede arrivano dopo i poster: l'hover non deve aspettare la rete
	const caricaSchede = useCallback(async (elenco) => {
		const nuove = {};
		await Promise.all(
			elenco.map(async (film) => {
				try {
					nuove[film.imdbID] = await getScheda(film.imdbID);
				} catch {
					nuove[film.imdbID] = null;
				}
			}),
		);
		setSchede((prev) => ({ ...prev, ...nuove }));
	}, []);

	// OMDb numera le pagine da 1 e ne restituisce dieci titoli ciascuna.
	// 'Response: False' vuol dire 'non c'e' niente qui', non e' un errore di rete
	const chiediPagina = useCallback(
		async (numero, signal) => {
			const response = await fetch(omdbUrl({ s: query, page: numero }), {
				signal,
			});
			if (!response.ok) {
				throw new Error(`HTTP ${response.status}`);
			}
			const data = await response.json();
			return data.Response === 'False' ? null : data;
		},
		[query],
	);

	// il caricamento iniziale, e ogni volta che cambia la ricerca o la sezione.
	// Le due funzioni stanno dentro l'effetto perche' servono solo a lui
	useEffect(() => {
		if (!sezione && !query) {
			return;
		}

		const miaRichiesta = new AbortController();
		controller.current = miaRichiesta;

		// una sezione per genere: prima la lista, poi i dettagli del primo gruppo
		const getSezione = async () => {
			const nuoviGrezzi = await getListaGenere(sezione);
			const primoGruppo = await risolviTitoli(
				sezione.tipo,
				nuoviGrezzi.slice(0, PER_GRUPPO),
			);

			setGrezzi(nuoviGrezzi);
			setRisolti(Math.min(PER_GRUPPO, nuoviGrezzi.length));
			setCaricati(primoGruppo.movies);
			setSchede(primoGruppo.schede);
			setTotaleCaricato(nuoviGrezzi.length);
		};

		// una ricerca per titolo: la prima pagina subito, le altre quando servono
		const getRicerca = async () => {
			const data = await chiediPagina(1, miaRichiesta.signal);

			if (!data) {
				setGrezzi([]);
				setCaricati([]);
				setSchede({});
				setTotaleCaricato(0);
				return;
			}

			setGrezzi([]);
			setCaricati(data.Search);
			setSchede({});
			setTotaleCaricato(Number(data.totalResults) || data.Search.length);
			setPaginaOmdb(1);

			await caricaSchede(data.Search);
		};

		const getMovies = async () => {
			setIsLoading(true);
			setError(null);
			setPagina(0);

			try {
				if (sezione) {
					await getSezione();
				} else {
					await getRicerca();
				}
			} catch (err) {
				if (err.name !== 'AbortError') {
					setError(err.message);
				}
			} finally {
				if (!miaRichiesta.signal.aborted) {
					setIsLoading(false);
				}
			}
		};

		getMovies();

		return () => miaRichiesta.abort();
	}, [query, sezione, caricaSchede, chiediPagina]);

	// la lista cambia mentre la guardo: qui non c'e' niente da ricaricare,
	// perche' i titoli arrivano gia' pronti. Servono solo le schede del
	// pannello che compare sopra la copertina, e sono in cache
	useEffect(() => {
		if (!titoli) {
			return;
		}

		const aggiornaSchede = async () => {
			await caricaSchede(titoli);
		};

		aggiornaSchede();
	}, [titoli, caricaSchede]);

	// l'unico compito di questo effetto e' tenere aggiornata la larghezza:
	// il numero di copertine lo ricava il render, non lui
	useEffect(() => {
		const misura = () => setLarghezza(window.innerWidth);

		window.addEventListener('resize', misura);
		return () => window.removeEventListener('resize', misura);
	}, []);

	// togliendo titoli dalla lista la striscia si accorcia: se ero sull'ultima
	// schermata e non esiste piu', mostro quella che esiste. Si calcola qui
	// invece di correggere lo stato, cosi' non serve un altro effetto
	const ultimaPagina = Math.max(0, Math.ceil(movies.length / perSchermata) - 1);
	const paginaVisibile = Math.min(pagina, ultimaPagina);

	// i titoli oltre il primo gruppo si chiedono solo quando servono davvero.
	// Restituisce quante copertine ci sono dopo il caricamento: chi l'ha
	// chiamata ne ha bisogno subito, e il nuovo stato non e' ancora leggibile
	const risolviProssimoGruppo = async () => {
		const prossimi = grezzi.slice(risolti, risolti + PER_GRUPPO);
		if (prossimi.length === 0) {
			return movies.length;
		}

		setCaricandoAltri(true);
		try {
			const nuovi = await risolviTitoli(sezione.tipo, prossimi);

			setCaricati((prev) => [...prev, ...nuovi.movies]);
			setSchede((prev) => ({ ...prev, ...nuovi.schede }));
			setRisolti(risolti + prossimi.length);

			return movies.length + nuovi.movies.length;
		} finally {
			setCaricandoAltri(false);
		}
	};

	// la pagina successiva di OMDb: dieci titoli in piu' in coda alla striscia
	const caricaProssimaPagina = async () => {
		const prossima = paginaOmdb + 1;

		setCaricandoAltri(true);
		try {
			const data = await chiediPagina(prossima, controller.current?.signal);

			// OMDb dichiara piu' risultati di quanti ne sappia servire:
			// correggo il totale invece di promettere titoli che non arriveranno
			if (!data) {
				setTotaleCaricato(movies.length);
				return movies.length;
			}

			// lo stesso imdbID puo' ricomparire su due pagine, e due key
			// uguali in React sono un guaio
			const visti = new Set(movies.map((film) => film.imdbID));
			const nuovi = data.Search.filter((film) => !visti.has(film.imdbID));

			setCaricati((prev) => [...prev, ...nuovi]);
			setPaginaOmdb(prossima);

			await caricaSchede(data.Search);

			return movies.length + nuovi.length;
		} catch (err) {
			// ricerca cambiata mentre caricavo: questi titoli non servono piu'
			if (err.name !== 'AbortError') {
				throw err;
			}
			return movies.length;
		} finally {
			setCaricandoAltri(false);
		}
	};

	const avanti = async () => {
		let quante = movies.length;

		// la schermata che sto per mostrare deve avere i suoi titoli pronti
		if ((paginaVisibile + 2) * perSchermata > movies.length) {
			if (sezione) {
				if (risolti < grezzi.length) {
					quante = await risolviProssimoGruppo();
				}
			} else if (movies.length < totale) {
				quante = await caricaProssimaPagina();
			}
		}

		// avanzo solo se la schermata successiva ha almeno una copertina
		if ((paginaVisibile + 1) * perSchermata < quante) {
			setPagina(paginaVisibile + 1);
		}
	};

	const indietro = () => setPagina(Math.max(0, paginaVisibile - 1));

	// il conteggio ha senso solo dopo una ricerca: accanto al titolo di una
	// sezione non risponde a nessuna domanda
	const testoConteggio = () => {
		if (sezione || titoli) {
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

	// quanti titoli posso ancora aggiungere: i grezzi non risolti in una
	// sezione, le pagine OMDb non ancora chieste in una ricerca
	const daVenire = sezione
		? grezzi.length - risolti
		: Math.max(0, (totale || 0) - movies.length);
	const puoAvanzare =
		(paginaVisibile + 1) * perSchermata < movies.length + daVenire;
	const conteggio = isLoading || error ? null : testoConteggio();

	return (
		<Container fluid as='section' className='mb-4'>
			<div className='d-flex align-items-baseline gap-2'>
				<h2 className='h5 mb-2'>{title}</h2>
				{conteggio && <span className='text-secondary small'>{conteggio}</span>}
			</div>

			{isLoading && (
				<Spinner animation='border' variant='light' role='status'>
					<span className='visually-hidden'>Caricamento...</span>
				</Spinner>
			)}

			{error && <Alert variant='danger'>Errore: {error}</Alert>}

			{!isLoading && !error && titoli && movies.length === 0 && (
				<p className='text-secondary'>
					La tua lista e&rsquo; vuota: aggiungi un titolo col{' '}
					<strong>+</strong> che compare sopra la copertina.
				</p>
			)}

			{!isLoading && !error && movies.length > 0 && (
				<div className='pista' style={{ '--per-schermata': perSchermata }}>
					<div
						className='striscia'
						style={{ transform: `translateX(-${paginaVisibile * 100}%)` }}
					>
						{movies.map((movie, indice) => (
							<div className='posto' key={movie.imdbID}>
								<SingleMovie
									movie={movie}
									scheda={schede[movie.imdbID]}
									origine={origineDi(indice, perSchermata)}
									onLista={onLista}
									nellaLista={inLista?.has(movie.imdbID)}
								/>
							</div>
						))}
					</div>

					{paginaVisibile > 0 && (
						<Button
							className='freccia freccia-sx'
							onClick={indietro}
							aria-label='Titoli precedenti'
						>
							<FaChevronLeft />
						</Button>
					)}

					{puoAvanzare && (
						<Button
							className='freccia freccia-dx'
							onClick={avanti}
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
};

export default MovieGallery;
