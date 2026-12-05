import { Button, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

// la rotta '*' finisce qui: un indirizzo che non esiste non deve lasciare
// la pagina vuota, senza spiegazione
const NonTrovata = () => (
	<Container fluid as='section' className='mb-4'>
		<h2 className='h5 mb-2'>Pagina non trovata</h2>
		<p className='text-secondary'>
			L&rsquo;indirizzo che hai aperto non corrisponde a nessuna sezione.
		</p>
		<Button as={Link} to='/' variant='danger'>
			Torna alla home
		</Button>
	</Container>
);

export default NonTrovata;
