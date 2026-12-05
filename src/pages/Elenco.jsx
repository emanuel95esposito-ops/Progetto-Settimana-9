import MovieGallery from '../components/MovieGallery.jsx';

// una pila di gallerie, una per sezione: la stessa forma serve alla home,
// a TV Shows, a Movies e a Recently Added. Cambia solo l'elenco in ingresso
const Elenco = ({ sezioni, vista, perLaLista }) =>
	sezioni.map((sezione) => (
		<MovieGallery
			key={sezione.titolo}
			title={sezione.titolo}
			sezione={sezione}
			vista={vista}
			{...perLaLista}
		/>
	));

export default Elenco;
