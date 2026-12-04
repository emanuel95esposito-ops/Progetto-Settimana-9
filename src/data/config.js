const OMDB_URL = 'https://www.omdbapi.com/';

export const omdbUrl = (params) =>
	`${OMDB_URL}?${new URLSearchParams({
		apikey: import.meta.env.VITE_OMDB_KEY,
		...params,
	})}`;

const TMDB_URL = 'https://api.themoviedb.org/3';

export const tmdbUrl = (percorso, params = {}) =>
	`${TMDB_URL}${percorso}?${new URLSearchParams({
		api_key: import.meta.env.VITE_TMDB_KEY,
		...params,
	})}`;

export const COMMENTS_URL =
	'https://striveschool-api.herokuapp.com/api/comments/';

export const TOKEN = import.meta.env.VITE_API_TOKEN;

export const authHeaders = () => ({
	Authorization: `Bearer ${TOKEN}`,
});

// OMDb risponde 200 anche quando non trova nulla: l'errore sta nel campo Response
export const checkOmdb = (data) => {
	if (data.Response === 'False') throw new Error(data.Error);
	return data;
};

// le immagini di TMDB arrivano come percorso parziale: w1280 basta per uno sfondo
export const tmdbImg = (percorso, dimensione = 'w1280') =>
	percorso ? `https://image.tmdb.org/t/p/${dimensione}${percorso}` : null;
