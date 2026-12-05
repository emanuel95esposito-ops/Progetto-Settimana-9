import { Button, Container } from 'react-bootstrap';
import MovieGallery from '../components/MovieGallery.jsx';

// /lista esiste anche senza accesso: prima il routing la voce del menu
// apriva direttamente la modale, ora l'indirizzo e' raggiungibile da chiunque
// — anche scritto a mano — quindi e' la pagina a chiedere di entrare
const MiaLista = ({ vista, perLaLista, titoli, utente, onAccedi }) => {
	if (!utente) {
		return (
			<Container fluid as='section' className='mb-4'>
				<h2 className='h5 mb-2'>La mia lista</h2>
				<p className='text-secondary'>
					Entra nel tuo profilo per tenere da parte i titoli che ti
					interessano.
				</p>
				<Button variant='danger' onClick={() => onAccedi('accedi')}>
					Accedi
				</Button>
			</Container>
		);
	}

	return (
		<MovieGallery
			title='La mia lista'
			titoli={titoli}
			vista={vista}
			{...perLaLista}
		/>
	);
};

export default MiaLista;
