import { Alert } from 'react-bootstrap';

// l'alert rosso degli errori, in sette punti del progetto. Il testo lo
// scrive chi chiama: 'Invio non riuscito' e 'Errore nel caricamento'
// dicono all'utente due cose diverse. Con onClose compare la X per chiudere
const Errore = ({ children, className, onClose }) => (
	<Alert
		variant='danger'
		className={className}
		dismissible={Boolean(onClose)}
		onClose={onClose}
	>
		{children}
	</Alert>
);

export default Errore;
