import { Spinner } from 'react-bootstrap';

// lo stesso spinner in cinque punti del progetto: cambiava solo il testo
// per i lettori di schermo e, in un caso, la dimensione. Tenerne uno solo
// vuol dire che il giorno in cui cambia, cambia dappertutto
const Caricamento = ({ testo = 'Caricamento...', piccolo = false }) => (
	<Spinner
		animation='border'
		variant='light'
		size={piccolo ? 'sm' : undefined}
		role='status'
	>
		<span className='visually-hidden'>{testo}</span>
	</Spinner>
);

export default Caricamento;
