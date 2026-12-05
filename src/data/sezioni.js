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

// i generi del menu della barra: solo serie, come dice il titolo 'TV Shows'.
// lo 'slug' e' il pezzo che finisce nell'indirizzo, /genere/commedia: un id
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

// dallo slug dell'indirizzo all'oggetto della sezione. Restituisce sempre lo
// STESSO oggetto dell'array, non una copia: MovieGallery confronta la prop
// per riferimento, e un oggetto nuovo a ogni render la farebbe ricaricare
// all'infinito, per lo stesso motivo spiegato in cima al file
export const trovaGenere = (slug) =>
	generiTv.find((genere) => genere.slug === slug) ?? null;

// il KIDS della barra in alto: TMDB ha un genere apposta per i bambini
export const sezioneKids = {
	titolo: "Per i piu' piccoli",
	tipo: 'tv',
	genere: 10762,
};
