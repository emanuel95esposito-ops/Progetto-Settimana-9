import { Navigate, useParams } from 'react-router-dom';

// /genere/commedia era l'indirizzo della v2.0.0, quando i generi erano solo
// quelli delle serie. Ora le serie stanno sotto /serie: invece di rompere il
// vecchio indirizzo, lo mando al nuovo. replace non lascia la tappa morta
// nella cronologia, altrimenti il tasto indietro ci ricadrebbe dentro
const VecchioGenere = () => {
	const { slug } = useParams();
	return <Navigate to={`/serie/${slug}`} replace />;
};

export default VecchioGenere;
