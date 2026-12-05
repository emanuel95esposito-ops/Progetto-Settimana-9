import { Component } from 'react';
import { Alert, Button, Form, Spinner } from 'react-bootstrap';
import { login, messaggioAuth, registra } from './auth.js';

// un solo form per le due cose: cambia la funzione che chiama e l'etichetta
// del bottone. Accesso e registrazione chiedono gli stessi due campi
class FormAccesso extends Component {
	state = {
		email: '',
		password: '',
		inCorso: false,
		errore: null,
	};

	// name dell'input e chiave dello stato coincidono: un solo gestore
	// per entrambi i campi
	scrivi = (evento) =>
		this.setState({ [evento.target.name]: evento.target.value, errore: null });

	invia = async (evento) => {
		evento.preventDefault();

		const { email, password } = this.state;
		const registrazione = this.props.modo === 'registrati';

		this.setState({ inCorso: true, errore: null });

		try {
			const utente = registrazione
				? await registra(email, password)
				: await login(email, password);
			this.props.onFatto(utente);
		} catch (errore) {
			this.setState({ errore: messaggioAuth(errore), inCorso: false });
		}
	};

	render() {
		const { email, password, inCorso, errore } = this.state;
		const registrazione = this.props.modo === 'registrati';

		return (
			<Form onSubmit={this.invia} noValidate>
				{errore && (
					<Alert variant='danger' className='py-2 small'>
						{errore}
					</Alert>
				)}

				<Form.Group className='mb-3' controlId='email-accesso'>
					<Form.Label className='small'>Email</Form.Label>
					<Form.Control
						type='email'
						name='email'
						value={email}
						onChange={this.scrivi}
						autoComplete='email'
						required
					/>
				</Form.Group>

				<Form.Group className='mb-4' controlId='password-accesso'>
					<Form.Label className='small'>Password</Form.Label>
					<Form.Control
						type='password'
						name='password'
						value={password}
						onChange={this.scrivi}
						autoComplete={registrazione ? 'new-password' : 'current-password'}
						required
					/>
					{registrazione && (
						<Form.Text className='text-secondary'>
							Almeno sei caratteri.
						</Form.Text>
					)}
				</Form.Group>

				<Button
					type='submit'
					variant='danger'
					className='w-100'
					disabled={inCorso}
				>
					{inCorso && <Spinner animation='border' size='sm' className='me-2' />}
					{registrazione ? 'Registrati' : 'Accedi'}
				</Button>
			</Form>
		);
	}
}

export default FormAccesso;
