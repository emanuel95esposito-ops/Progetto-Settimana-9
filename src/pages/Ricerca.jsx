import { Navigate, useSearchParams } from 'react-router-dom';
import MovieGallery from '../components/MovieGallery.jsx';

// la ricerca vive nella parte dopo il punto interrogativo, /cerca?q=matrix:
// e' un filtro, non una pagina diversa, e cosi' l'indirizzo si puo' copiare
// e incollare a qualcun altro
const Ricerca = ({ vista, perLaLista }) => {
	const [parametri] = useSearchParams();
	const query = parametri.get('q')?.trim() ?? '';

	// /cerca senza niente da cercare non e' una pagina: rimando alla home
	// con replace, cosi' il tasto indietro non ci riporta dentro
	if (!query) {
		return <Navigate to='/' replace />;
	}

	return (
		<MovieGallery
			title={`Risultati per "${query}"`}
			query={query}
			vista={vista}
			{...perLaLista}
		/>
	);
};

export default Ricerca;
