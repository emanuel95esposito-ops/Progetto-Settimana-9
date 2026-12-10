import { useEffect, useState } from 'react';
import { Button, Spinner } from 'react-bootstrap';
import { FaArrowLeft } from 'react-icons/fa';
import { useNavigate, useParams } from 'react-router';
import { getScheda } from '../data/dettagli.js';

// il player sta su un indirizzo suo, /guarda/<id IMDb>, come su Netflix.
// Quindi deve funzionare anche aperto a freddo in una scheda nuova: l'unica
// cosa che ha e' l'id letto dall'indirizzo, il resto se lo va a prendere
const Guarda = () => {
	const { id } = useParams();
	const navigate = useNavigate();

	const [scheda, setScheda] = useState(null);
	const [isLoading, setIsLoading] = useState(true);
	const [errore, setErrore] = useState(null);

	// getScheda non accetta un signal, quindi al posto di AbortController
	// uso una bandierina: se il componente sparisce prima che la risposta
	// arrivi, i setState non vengono piu' chiamati
	useEffect(() => {
		let annullato = false;

		const carica = async () => {
			setIsLoading(true);
			setErrore(null);
			try {
				const trovata = await getScheda(id);
				if (!annullato) {
					setScheda(trovata);
				}
			} catch (err) {
				if (!annullato) {
					setErrore(err.message);
				}
			} finally {
				if (!annullato) {
					setIsLoading(false);
				}
			}
		};

		carica();

		return () => {
			annullato = true;
		};
	}, [id]);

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
		return (
			<div className='player d-flex align-items-center justify-content-center'>
				<Spinner animation='border' variant='light' role='status'>
					<span className='visually-hidden'>Caricamento del video...</span>
				</Spinner>
			</div>
		);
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
			<div className='player-indietro'>{indietro}</div>
		</div>
	);
};

export default Guarda;