import { useState } from 'react';
import { Button, Form, Spinner } from 'react-bootstrap';
import {
	controllaPassword,
	login,
	messaggioAuth,
	registra,
	REGOLE_PASSWORD,
} from './auth.js';
import Errore from '../components/common/Errore.jsx';

const CAMPI_VUOTI = { nome: '', email: '', password: '', conferma: '' };

// un solo form per le due cose: cambia la funzione che chiama e l'etichetta
// del bottone. La registrazione chiede tre campi in piu' — nome, conferma
// della password — che all'accesso non servono
const FormAccesso = ({ modo, onFatto }) => {
	const [campi, setCampi] = useState(CAMPI_VUOTI);
	const [inCorso, setInCorso] = useState(false);
	const [errore, setErrore] = useState(null);

	const { nome, email, password, conferma } = campi;
	const registrazione = modo === 'registrati';

	// name dell'input e chiave dello stato coincidono: un solo gestore
	// per tutti i campi
	const scrivi = (evento) => {
		const { name, value } = evento.target;
		setCampi((prev) => ({ ...prev, [name]: value }));
		setErrore(null);
	};

	// i controlli fatti qui, prima di chiamare il servizio: cosi' l'errore
	// compare subito e non si consuma un tentativo in rete per un refuso
	const problemaLocale = () => {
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

	const invia = async (evento) => {
		evento.preventDefault();

		if (registrazione) {
			const problema = problemaLocale();
			if (problema) {
				setErrore(problema);
				return;
			}
		}

		setInCorso(true);
		setErrore(null);

		try {
			const utente = registrazione
				? await registra(nome.trim(), email, password)
				: await login(email, password);
			onFatto(utente);
		} catch (err) {
			setErrore(messaggioAuth(err));
			setInCorso(false);
		}
	};

	// il bordo rosso appare mentre si scrive, ma solo quando c'e'
	// qualcosa da confrontare: non mentre il campo e' ancora vuoto
	const nonCoincidono =
		registrazione && conferma.length > 0 && password !== conferma;

	return (
		<Form onSubmit={invia} noValidate>
			{errore && <Errore className='py-2 small'>{errore}</Errore>}

			{registrazione && (
				<Form.Group className='mb-3' controlId='nome-accesso'>
					<Form.Label className='small'>Nome</Form.Label>
					<Form.Control
						type='text'
						name='nome'
						value={nome}
						onChange={scrivi}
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
					onChange={scrivi}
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
					onChange={scrivi}
					autoComplete={registrazione ? 'new-password' : 'current-password'}
					required
				/>
				{registrazione && (
					<Form.Text className='text-secondary'>{REGOLE_PASSWORD}</Form.Text>
				)}
			</Form.Group>

			{registrazione && (
				<Form.Group className='mb-4' controlId='conferma-accesso'>
					<Form.Label className='small'>Ripeti la password</Form.Label>
					<Form.Control
						type='password'
						name='conferma'
						value={conferma}
						onChange={scrivi}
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
};

export default FormAccesso;
