import { Button, Modal } from 'react-bootstrap';
import FormAccesso from './FormAccesso.jsx';

// finche' non c'e' il router l'accesso vive in una modale: nessuna pagina da
// raggiungere, nessun indirizzo da inventare. Quando arriveranno le rotte,
// FormAccesso si riusa tale e quale dentro /accedi e /registrati.
//
// quale dei due moduli mostrare lo decide App, perche' lo decide il menu:
// qui non c'e' stato da tenere, solo il collegamento che chiede il cambio
const AuthModal = ({ modo, onCambiaModo, onHide }) => {
	const registrazione = modo === 'registrati';

	return (
		<Modal
			show={!!modo}
			onHide={onHide}
			centered
			contentClassName='bg-dark text-white'
		>
			<Modal.Header closeButton>
				<Modal.Title className='h5'>
					{registrazione ? 'Crea un profilo' : 'Accedi'}
				</Modal.Title>
			</Modal.Header>

			<Modal.Body>
				{/* la key cambia con il modo: React rimonta il form, cosi' un
				    errore dell'accesso non resta appeso alla registrazione */}
				<FormAccesso key={modo} modo={modo} onFatto={onHide} />

				<div className='text-center mt-3'>
					<Button
						variant='link'
						className='small text-secondary p-0 text-decoration-none'
						onClick={() => onCambiaModo(registrazione ? 'accedi' : 'registrati')}
					>
						{registrazione
							? 'Hai gia\u2019 un profilo? Accedi'
							: 'Non hai un profilo? Registrati'}
					</Button>
				</div>
			</Modal.Body>
		</Modal>
	);
};

export default AuthModal;
