import { checkOmdb, omdbUrl, tmdbUrl } from './config.js';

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
	const data = await fetch(tmdbUrl(percorso, { language: 'it-IT' })).then((r) =>
		r.json(),
	);

	const scheda = {
		durata: film ? `${data.runtime} min` : `${data.number_of_seasons} stagioni`,
		generi: (data.genres || []).map((genere) => genere.name).join(', '),
		backdrop: data.backdrop_path,
	};

	cacheSchede.set(movieId, scheda);
	return scheda;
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
