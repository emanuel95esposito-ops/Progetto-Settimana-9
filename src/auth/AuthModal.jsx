import { Component } from 'react';
import { Button, Modal } from 'react-bootstrap';
import FormAccesso from './FormAccesso.jsx';

// finche' non c'e' il router l'accesso vive in una modale: nessuna pagina
// da raggiungere, nessun indirizzo da inventare. Quando arriveranno le rotte,
// FormAccesso si riusa tale e quale dentro /accedi e /registrati
class AuthModal extends Component {
	state = {
		modo: 'accedi',
	};

	cambiaModo = () =>
		this.setState((prev) => ({
			modo: prev.modo === 'accedi' ? 'registrati' : 'accedi',
		}));

	render() {
		const { show, onHide } = this.props;
		const registrazione = this.state.modo === 'registrati';

		return (
			<Modal
				show={show}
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
					<FormAccesso
						key={this.state.modo}
						modo={this.state.modo}
						onFatto={onHide}
					/>

					<div className='text-center mt-3'>
						<Button
							variant='link'
							className='small text-secondary p-0 text-decoration-none'
							onClick={this.cambiaModo}
						>
							{registrazione
								? 'Hai gia\u2019 un profilo? Accedi'
								: 'Non hai un profilo? Registrati'}
						</Button>
					</div>
				</Modal.Body>
			</Modal>
		);
	}
}

export default AuthModal;
