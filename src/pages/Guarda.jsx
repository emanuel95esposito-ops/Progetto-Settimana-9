import { Button } from 'react-bootstrap';
import { FaArrowLeft } from 'react-icons/fa';
import { useNavigate, useParams } from 'react-router';
import { getScheda } from '../data/dettagli.js';
import Caricamento from '../components/common/Caricamento.jsx';
import { useDati } from '../hooks/useDati.js';

// il player sta su un indirizzo suo, /guarda/<id IMDb>, come su Netflix.
// Quindi deve funzionare anche aperto a freddo in una scheda nuova: l'unica
// cosa che ha e' l'id letto dall'indirizzo, il resto se lo va a prendere
const Guarda = () => {
	const { id } = useParams();
	const navigate = useNavigate();

	const { dati: scheda, isLoading, errore } = useDati(getScheda, id);

	const indietro = (
		<Button
			variant='light'
			size='sm'
			className='d-inline-flex align-items-center gap-2'
			onClick={() => navigate(-1)}
		>
			<FaArrowLeft />
			Indietro
		</Button>
	);

	if (isLoading) {
		return <Caricamento testo='Caricamento del video...' />;
	}

	if (errore || !scheda.trailerKey) {
		return (
			<div className='player d-flex flex-column align-items-center justify-content-center text-center gap-3'>
				<p className='mb-0'>
					{errore
						? `Non riesco a caricare il titolo (${errore}).`
						: 'Per questo titolo non risulta nessun video.'}
				</p>
				{indietro}
			</div>
		);
	}

	return (
		<div className='player'>
			<iframe
				src={`https://www.youtube-nocookie.com/embed/${scheda.trailerKey}?autoplay=1&rel=0`}
				title={`Trailer di ${scheda.titolo}`}
				allow='autoplay; encrypted-media; fullscreen; picture-in-picture'
				allowFullScreen
			></iframe>
		</div>
	);
};

export default Guarda;
