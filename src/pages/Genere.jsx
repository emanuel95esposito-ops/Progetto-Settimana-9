import { useParams } from 'react-router-dom';
import MovieGallery from '../components/MovieGallery.jsx';
import { trovaGenere } from '../data/sezioni.js';
import NonTrovata from './NonTrovata.jsx';

// useParams legge il pezzo variabile dell'indirizzo: in /genere/commedia
// lo slug e' 'commedia', ed e' il nome dato alla rotta con /genere/:slug
const Genere = ({ vista, perLaLista }) => {
	const { slug } = useParams();
	const sezione = trovaGenere(slug);

	// un genere inventato a mano nell'indirizzo non deve rompere la pagina
	if (!sezione) {
		return <NonTrovata />;
	}

	return (
		<MovieGallery
			title={sezione.titolo}
			sezione={sezione}
			vista={vista}
			{...perLaLista}
		/>
	);
};

export default Genere;
