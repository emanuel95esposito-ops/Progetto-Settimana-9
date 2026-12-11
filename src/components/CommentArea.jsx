import { useState } from 'react';
import { Alert, Badge, Button, Form, ListGroup } from 'react-bootstrap';
import { TOKEN } from '../data/config.js';
import { useRecensioni } from '../hooks/useRecensioni.js';
import Caricamento from './common/Caricamento.jsx';
import Errore from './common/Errore.jsx';

const initialComment = { comment: '', rate: '1' };

const CommentArea = ({ movieId }) => {
	const [newComment, setNewComment] = useState(initialComment);
	const {
		comments,
		isLoading,
		fetchError,
		isSaving,
		saveError,
		aggiungi,
		cancella,
	} = useRecensioni(movieId);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setNewComment((prev) => ({ ...prev, [name]: value }));
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		const riuscito = await aggiungi(newComment);
		if (riuscito) {
			setNewComment(initialComment);
		}
	};

	// il messaggio sul token non puo' stare dentro l'effetto, altrimenti
	// scriverebbe uno stato mentre l'effetto gira e il lint lo vieta:
	// qui e' un ritorno anticipato, deciso al momento di disegnare
	if (!TOKEN) {
		return (
			<Errore className='mt-4'>
				Manca VITE_API_TOKEN nel file .env: aggiungilo e riavvia npm run dev.
			</Errore>
		);
	}

	return (
		<section className='mt-4'>
			<Form onSubmit={handleSubmit} className='mb-3'>
				<Form.Group className='mb-2' controlId='comment'>
					<Form.Label>La tua recensione</Form.Label>
					<Form.Control
						as='textarea'
						rows={2}
						name='comment'
						value={newComment.comment}
						onChange={handleChange}
						required
					/>
				</Form.Group>

				<Form.Group className='mb-2' controlId='rate'>
					<Form.Label>Voto</Form.Label>
					<Form.Select
						name='rate'
						value={newComment.rate}
						onChange={handleChange}
					>
						{[1, 2, 3, 4, 5].map((n) => (
							<option key={n} value={n}>
								{n}
							</option>
						))}
					</Form.Select>
				</Form.Group>

				<Button type='submit' variant='netflix' disabled={isSaving}>
					{isSaving ? 'Invio...' : 'Invia'}
				</Button>

				{saveError && (
					<Errore className='mt-2'>Invio non riuscito: {saveError}</Errore>
				)}
			</Form>
			<h3 className='h6 mt-3'>Recensioni</h3>

			{isLoading && <Caricamento />}

			{fetchError && <Errore>Errore nel caricamento: {fetchError}</Errore>}

			{!isLoading && !fetchError && (
				<>
					{comments.length === 0 && (
						<Alert variant='info'>Nessuna recensione per questo titolo</Alert>
					)}

					<ListGroup>
						{comments.map((comment) => (
							<ListGroup.Item
								key={comment._id}
								className='d-flex align-items-center gap-2'
							>
								<Badge bg='warning' text='dark'>
									{comment.rate}
								</Badge>
								<span className='me-auto'>{comment.comment}</span>
								<Button
									variant='outline-danger'
									size='sm'
									onClick={() => cancella(comment._id)}
								>
									Elimina
								</Button>
							</ListGroup.Item>
						))}
					</ListGroup>
				</>
			)}
		</section>
	);
};

export default CommentArea;
