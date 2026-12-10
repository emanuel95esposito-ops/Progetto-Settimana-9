import { Button, Container } from 'react-bootstrap';
import { Link } from 'react-router';

// la rotta '*' finisce qui: un indirizzo che non esiste non deve lasciare
// la pagina vuota, senza spiegazione
const NonTrovata = () => (
	<Container
		fluid
		as='section'
		className='pagina-vuota d-flex flex-column justify-content-center align-items-center text-center'
	>
		<h2 className='h3 mb-3'>Pagina non trovata</h2>
		<p className='text-secondary mb-4'>
			L&rsquo;indirizzo che hai aperto non corrisponde a nessuna sezione.
		</p>
		<Button as={Link} to='/' variant='danger'>
			Torna alla home
		</Button>
	</Container>
);

export default NonTrovata;
