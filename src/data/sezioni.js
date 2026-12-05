// gli id dei generi sono quelli di TMDB: film e serie hanno liste diverse
// (le serie non hanno 'Azione' ma 'Action & Adventure', id 10759).
// gli array stanno qui e non dentro un render: React ricreerebbe gli oggetti
// a ogni passaggio e le gallerie rifarebbero il fetch all'infinito

// la home resta mista, film e serie insieme
export const sezioniHome = [
	{ titolo: 'Serie fantascienza e fantasy', tipo: 'tv', genere: 10765 },
	{ titolo: 'Serie crime', tipo: 'tv', genere: 80 },
	{ titolo: 'Serie comiche', tipo: 'tv', genere: 35 },
	{ titolo: "Film d'azione", tipo: 'movie', genere: 28 },
];

// /serie: solo serie
export const sezioniSerie = [
	{ titolo: 'Serie fantascienza e fantasy', tipo: 'tv', genere: 10765 },
	{ titolo: 'Serie crime', tipo: 'tv', genere: 80 },
	{ titolo: 'Serie comiche', tipo: 'tv', genere: 35 },
	{ titolo: 'Serie drammatiche', tipo: 'tv', genere: 18 },
];

// /film: solo film
export const sezioniFilm = [
	{ titolo: "Film d'azione", tipo: 'movie', genere: 28 },
	{ titolo: 'Commedie', tipo: 'movie', genere: 35 },
	{ titolo: 'Fantascienza', tipo: 'movie', genere: 878 },
	{ titolo: 'Horror', tipo: 'movie', genere: 27 },
];

// la data di oggi serve a tagliare fuori quello che deve ancora uscire:
// /discover ordinato per data restituirebbe prima i titoli del futuro.
// si calcola una volta sola, al caricamento del modulo, per lo stesso motivo
// per cui gli array stanno qui: un valore nuovo a ogni render farebbe
// ricaricare le gallerie senza fine
const oggi = new Date().toISOString().slice(0, 10);

// /novita: niente genere, conta solo quando e' uscito. Il numero minimo di
// voti tiene fuori le uscite sconosciute, di cui TMDB e' piena
export const sezioniNovita = [
	{
		titolo: 'Film appena usciti',
		tipo: 'movie',
		ordina: 'primary_release_date.desc',
		filtri: { 'primary_release_date.lte': oggi, 'vote_count.gte': 50 },
	},
	{
		titolo: 'Serie appena arrivate',
		tipo: 'tv',
		ordina: 'first_air_date.desc',
		filtri: { 'first_air_date.lte': oggi, 'vote_count.gte': 20 },
	},
];

// i generi del menu della barra quando si guardano le serie.
// lo 'slug' e' il pezzo che finisce nell'indirizzo, /serie/commedia: un id
// numerico funzionerebbe, ma un indirizzo leggibile si capisce e si condivide
export const generiTv = [
	{
		titolo: 'Action & Adventure',
		slug: 'action-adventure',
		tipo: 'tv',
		genere: 10759,
	},
	{ titolo: 'Animazione', slug: 'animazione', tipo: 'tv', genere: 16 },
	{ titolo: 'Commedia', slug: 'commedia', tipo: 'tv', genere: 35 },
	{ titolo: 'Crime', slug: 'crime', tipo: 'tv', genere: 80 },
	{ titolo: 'Documentario', slug: 'documentario', tipo: 'tv', genere: 99 },
	{ titolo: 'Dramma', slug: 'dramma', tipo: 'tv', genere: 18 },
	{ titolo: 'Famiglia', slug: 'famiglia', tipo: 'tv', genere: 10751 },
	{ titolo: 'Mistero', slug: 'mistero', tipo: 'tv', genere: 9648 },
	{ titolo: 'Reality', slug: 'reality', tipo: 'tv', genere: 10764 },
	{
		titolo: 'Sci-Fi & Fantasy',
		slug: 'sci-fi-fantasy',
		tipo: 'tv',
		genere: 10765,
	},
	{ titolo: 'Western', slug: 'western', tipo: 'tv', genere: 37 },
];

// gli stessi slug possono ripetersi qui sotto senza confusione: 'commedia'
// delle serie vive in /serie/commedia, quello dei film in /film/commedia
export const generiFilm = [
	{ titolo: 'Azione', slug: 'azione', tipo: 'movie', genere: 28 },
	{ titolo: 'Avventura', slug: 'avventura', tipo: 'movie', genere: 12 },
	{ titolo: 'Animazione', slug: 'animazione', tipo: 'movie', genere: 16 },
	{ titolo: 'Commedia', slug: 'commedia', tipo: 'movie', genere: 35 },
	{ titolo: 'Crime', slug: 'crime', tipo: 'movie', genere: 80 },
	{ titolo: 'Documentario', slug: 'documentario', tipo: 'movie', genere: 99 },
	{ titolo: 'Dramma', slug: 'dramma', tipo: 'movie', genere: 18 },
	{ titolo: 'Famiglia', slug: 'famiglia', tipo: 'movie', genere: 10751 },
	{ titolo: 'Fantasy', slug: 'fantasy', tipo: 'movie', genere: 14 },
	{ titolo: 'Horror', slug: 'horror', tipo: 'movie', genere: 27 },
	{ titolo: 'Fantascienza', slug: 'fantascienza', tipo: 'movie', genere: 878 },
	{ titolo: 'Thriller', slug: 'thriller', tipo: 'movie', genere: 53 },
];

// dallo slug dell'indirizzo all'oggetto della sezione. Restituisce sempre lo
// STESSO oggetto dell'elenco, non una copia: MovieGallery confronta la prop
// per riferimento, e un oggetto nuovo a ogni render la farebbe ricaricare
// all'infinito, per lo stesso motivo spiegato in cima al file
export const trovaPerSlug = (elenco, slug) =>
	elenco.find((genere) => genere.slug === slug) ?? null;

// il KIDS della barra in alto: TMDB ha un genere apposta per i bambini
export const sezioneKids = {
	titolo: "Per i piu' piccoli",
	tipo: 'tv',
	genere: 10762,
};
