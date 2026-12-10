import { checkOmdb, omdbUrl, tmdbImg, tmdbUrl } from './config.js';

const cache = new Map();

export const valido = (campo) => campo && campo !== 'N/A';

export const getDettaglio = async (movieId, signal) => {
	if (cache.has(movieId)) {
		return cache.get(movieId);
	}

	const response = await fetch(omdbUrl({ i: movieId, plot: 'full' }), {
		signal,
	});
	if (!response.ok) {
		throw new Error(`HTTP ${response.status}`);
	}

	const data = checkOmdb(await response.json());
	cache.set(movieId, data);
	return data;
};

// scala di preferenze per il trailer: italiano ufficiale, poi ufficiale,
// poi italiano, poi il primo disponibile
export const scegliTrailer = (video) => {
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

// la stessa scheda serve all'hover e al trailer della modale:
// durata, generi e chiave del video arrivano tutti da una sola risposta
const creaScheda = (data, tipo) => ({
	durata:
		tipo === 'tv'
			? `${data.number_of_seasons} stagion${data.number_of_seasons === 1 ? 'e' : 'i'}`
			: `${data.runtime} min`,
	generi: (data.genres || []).map((genere) => genere.name).join(', '),
	titolo: data.title || data.name,
	backdrop: data.backdrop_path,
	trailerKey: scegliTrailer(data.videos?.results || [])?.key || null,
});

// scheda breve per l'hover delle card: TMDB non ha limite giornaliero
// e restituisce i generi in italiano. /find e' l'unico endpoint che accetta
// un id IMDb senza sapere in anticipo se e' un film o una serie.
const cacheSchede = new Map();

export const getScheda = async (movieId) => {
	if (cacheSchede.has(movieId)) {
		return cacheSchede.get(movieId);
	}

	const trovato = await fetch(
		tmdbUrl(`/find/${movieId}`, { external_source: 'imdb_id' }),
	).then((r) => r.json());

	const film = trovato.movie_results?.[0];
	const serie = trovato.tv_results?.[0];
	if (!film && !serie) {
		throw new Error('titolo non presente su TMDB');
	}

	const percorso = film ? `/movie/${film.id}` : `/tv/${serie.id}`;
	const data = await fetch(
		tmdbUrl(percorso, {
			language: 'it-IT',
			append_to_response: 'videos',
			include_video_language: 'it,en',
		}),
	).then((r) => r.json());

	const scheda = creaScheda(data, film ? 'movie' : 'tv');

	cacheSchede.set(movieId, scheda);
	return scheda;
};

// la lista di /discover: una sola chiamata, titoli grezzi senza id IMDb.
// diciotto bastano per tre schermate da sei
export const getListaGenere = async ({ tipo, genere, ordina, filtri }) => {
	const response = await fetch(
		tmdbUrl(`/discover/${tipo}`, {
			language: 'it-IT',
			sort_by: ordina ?? 'popularity.desc',
			// una sezione senza genere esiste: /novita guarda solo la data
			...(genere ? { with_genres: genere } : {}),
			...filtri,
		}),
	);
	if (!response.ok) {
		throw new Error(`HTTP ${response.status}`);
	}

	const data = await response.json();
	return (data.results || [])
		.filter((titolo) => titolo.poster_path)
		.slice(0, 18);
};

// risolve un gruppo di titoli grezzi: una chiamata ciascuno, che porta
// id IMDb, durata, generi e trailer tutti insieme. OMDb non sa cercare
// per genere, TMDB si', ma non restituisce l'id IMDb nelle liste
export const risolviTitoli = async (tipo, grezzi) => {
	const dettagli = await Promise.all(
		grezzi.map((titolo) =>
			fetch(
				tmdbUrl(`/${tipo}/${titolo.id}`, {
					language: 'it-IT',
					append_to_response: 'external_ids,videos',
					include_video_language: 'it,en',
				}),
			).then((r) => r.json()),
		),
	);

	const movies = [];
	const schede = {};

	for (const d of dettagli) {
		const imdbID = d.external_ids?.imdb_id;
		// senza id IMDb la modale non saprebbe cosa chiedere a OMDb
		if (!imdbID) {
			continue;
		}

		movies.push({
			imdbID,
			Title: d.title || d.name,
			Year: (d.release_date || d.first_air_date || '').slice(0, 4),
			Poster: tmdbImg(d.poster_path, 'w342'),
			Type: tipo === 'tv' ? 'series' : 'movie',
		});

		schede[imdbID] = creaScheda(d, tipo);
		// la riempio anche nella cache condivisa: se lo stesso titolo
		// ricompare da una ricerca, l'hover non richiedera' niente
		cacheSchede.set(imdbID, schede[imdbID]);
	}

	return { movies, schede };
};

// titolo in evidenza per l'hero: cambia da solo ogni settimana.
// la seconda chiamata serve all'id IMDb (modale e commenti ragionano su quello)
// e al trailer: append_to_response unisce le due risorse in una sola richiesta.
export const getInEvidenza = async () => {
	const response = await fetch(
		tmdbUrl('/trending/all/week', { language: 'it-IT' }),
	);
	if (!response.ok) {
		throw new Error(`HTTP ${response.status}`);
	}

	const data = await response.json();
	const utilizzabili = (data.results || []).filter(
		(titolo) => titolo.backdrop_path && titolo.overview,
	);
	const titolo = utilizzabili[0];
	if (!titolo) {
		return null;
	}

	const percorso =
		titolo.media_type === 'tv' ? `/tv/${titolo.id}` : `/movie/${titolo.id}`;
	const extra = await fetch(
		tmdbUrl(percorso, {
			language: 'it-IT',
			append_to_response: 'external_ids,videos',
			include_video_language: 'it,en',
		}),
	).then((r) => r.json());

	const trailer = scegliTrailer(extra.videos?.results || []);

	return {
		...titolo,
		imdbID: extra.external_ids?.imdb_id || null,
		trailerKey: trailer?.key || null,
	};
};
