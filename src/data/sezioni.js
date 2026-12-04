// gli id dei generi sono quelli di TMDB: film e serie hanno liste diverse
// (le serie non hanno 'Azione' ma 'Action & Adventure', id 10759).
// l'array sta qui e non dentro un render: React ricreerebbe gli oggetti
// a ogni passaggio e le gallerie rifarebbero il fetch all'infinito
export const sezioniHome = [
	{ titolo: 'Serie fantascienza e fantasy', tipo: 'tv', genere: 10765 },
	{ titolo: 'Serie crime', tipo: 'tv', genere: 80 },
	{ titolo: 'Serie comiche', tipo: 'tv', genere: 35 },
	{ titolo: "Film d'azione", tipo: 'movie', genere: 28 },
];

// i generi del menu della barra: solo serie, come dice il titolo 'TV Shows'
export const generiTv = [
	{ titolo: 'Action & Adventure', tipo: 'tv', genere: 10759 },
	{ titolo: 'Animazione', tipo: 'tv', genere: 16 },
	{ titolo: 'Commedia', tipo: 'tv', genere: 35 },
	{ titolo: 'Crime', tipo: 'tv', genere: 80 },
	{ titolo: 'Documentario', tipo: 'tv', genere: 99 },
	{ titolo: 'Dramma', tipo: 'tv', genere: 18 },
	{ titolo: 'Famiglia', tipo: 'tv', genere: 10751 },
	{ titolo: 'Mistero', tipo: 'tv', genere: 9648 },
	{ titolo: 'Reality', tipo: 'tv', genere: 10764 },
	{ titolo: 'Sci-Fi & Fantasy', tipo: 'tv', genere: 10765 },
	{ titolo: 'Western', tipo: 'tv', genere: 37 },
];

// il KIDS della barra in alto: TMDB ha un genere apposta per i bambini
export const sezioneKids = {
	titolo: "Per i piu' piccoli",
	tipo: 'tv',
	genere: 10762,
};
