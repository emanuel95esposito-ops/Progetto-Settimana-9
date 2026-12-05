import { Component } from 'react';
import { Alert, Button, Form, Spinner } from 'react-bootstrap';
import {
	controllaPassword,
	login,
	messaggioAuth,
	registra,
	REGOLE_PASSWORD,
} from './auth.js';

// un solo form per le due cose: cambia la funzione che chiama e l'etichetta
// del bottone. La registrazione chiede tre campi in piu' — nome, conferma
// della password — che all'accesso non servono
class FormAccesso extends Component {
	state = {
		nome: '',
		email: '',
		password: '',
		conferma: '',
		inCorso: false,
		errore: null,
	};

	// name dell'input e chiave dello stato coincidono: un solo gestore
	// per tutti i campi
	scrivi = (evento) =>
		this.setState({ [evento.target.name]: evento.target.value, errore: null });

	// i controlli fatti qui, prima di chiamare il servizio: cosi' l'errore
	// compare subito e non si consuma un tentativo in rete per un refuso
	problemaLocale = () => {
		const { nome, password, conferma } = this.state;

		if (!nome.trim()) {
			return 'Scrivi il nome da mostrare nel profilo.';
		}

		const passwordDebole = controllaPassword(password);
		if (passwordDebole) {
			return passwordDebole;
		}

		if (password !== conferma) {
			return 'Le due password non coincidono.';
		}

		return null;
	};

	invia = async (evento) => {
		evento.preventDefault();

		const { nome, email, password } = this.state;
		const registrazione = this.props.modo === 'registrati';

		if (registrazione) {
			const problema = this.problemaLocale();
			if (problema) {
				this.setState({ errore: problema });
				return;
			}
		}

		this.setState({ inCorso: true, errore: null });

		try {
			const utente = registrazione
				? await registra(nome.trim(), email, password)
				: await login(email, password);
			this.props.onFatto(utente);
		} catch (errore) {
			this.setState({ errore: messaggioAuth(errore), inCorso: false });
		}
	};

	render() {
		const { nome, email, password, conferma, inCorso, errore } = this.state;
		const registrazione = this.props.modo === 'registrati';

		// il bordo rosso appare mentre si scrive, ma solo quando c'e'
		// qualcosa da confrontare: non mentre il campo e' ancora vuoto
		const nonCoincidono =
			registrazione && conferma.length > 0 && password !== conferma;

		return (
			<Form onSubmit={this.invia} noValidate>
				{errore && (
					<Alert variant='danger' className='py-2 small'>
						{errore}
					</Alert>
				)}

				{registrazione && (
					<Form.Group className='mb-3' controlId='nome-accesso'>
						<Form.Label className='small'>Nome</Form.Label>
						<Form.Control
							type='text'
							name='nome'
							value={nome}
							onChange={this.scrivi}
							autoComplete='nickname'
							required
						/>
						<Form.Text className='text-secondary'>
							E&rsquo; il nome che compare nella barra in alto.
						</Form.Text>
					</Form.Group>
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

				<Form.Group
					className={registrazione ? 'mb-3' : 'mb-4'}
					controlId='password-accesso'
				>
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
							{REGOLE_PASSWORD}
						</Form.Text>
					)}
				</Form.Group>

				{registrazione && (
					<Form.Group className='mb-4' controlId='conferma-accesso'>
						<Form.Label className='small'>Ripeti la password</Form.Label>
						<Form.Control
							type='password'
							name='conferma'
							value={conferma}
							onChange={this.scrivi}
							autoComplete='new-password'
							isInvalid={nonCoincidono}
							required
						/>
						<Form.Control.Feedback type='invalid'>
							Le due password non coincidono.
						</Form.Control.Feedback>
					</Form.Group>
				)}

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

