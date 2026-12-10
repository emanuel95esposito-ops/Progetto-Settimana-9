import { useEffect, useState } from 'react';
import {
	Alert,
	Badge,
	Button,
	Form,
	ListGroup,
	Spinner,
} from 'react-bootstrap';
import { COMMENTS_URL, TOKEN, authHeaders } from '../data/config.js';

const initialComment = { comment: '', rate: '1' };

const CommentArea = ({ movieId }) => {
	const [comments, setComments] = useState([]);
	const [isLoading, setIsLoading] = useState(false);
	const [fetchError, setFetchError] = useState(null);
	const [newComment, setNewComment] = useState(initialComment);
	const [isSaving, setIsSaving] = useState(false);
	const [saveError, setSaveError] = useState(null);

	// il controller vive dentro l'effetto: React esegue il return prima di
	// rieseguirlo, quindi la richiesta vecchia si annulla da sola
	useEffect(() => {
		if (!movieId || !TOKEN) {
			return;
		}

		const controller = new AbortController();

		const getComments = async () => {
			setIsLoading(true);
			setFetchError(null);

			try {
				const response = await fetch(COMMENTS_URL + movieId, {
					headers: authHeaders(),
					signal: controller.signal,
				});
				if (!response.ok) {
					throw new Error(`HTTP ${response.status}`);
				}
				setComments(await response.json());
			} catch (err) {
				if (err.name !== 'AbortError') {
					setFetchError(err.message);
				}
			} finally {
				if (!controller.signal.aborted) {
					setIsLoading(false);
				}
			}
		};

		getComments();

		return () => controller.abort();
	}, [movieId]);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setNewComment((prev) => ({ ...prev, [name]: value }));
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		setIsSaving(true);
		setSaveError(null);

		try {
			const response = await fetch(COMMENTS_URL, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					...authHeaders(),
				},
				body: JSON.stringify({
					comment: newComment.comment,
					rate: Number(newComment.rate),
					elementId: movieId,
				}),
			});

			if (!response.ok) {
				throw new Error(`HTTP ${response.status}`);
			}

			const saved = await response.json();

			setComments((prev) => [...prev, saved]);
			setNewComment(initialComment);
		} catch (err) {
			setSaveError(err.message);
		} finally {
			setIsSaving(false);
		}
	};

	const deleteComment = async (commentId) => {
		setSaveError(null);

		try {
			const response = await fetch(COMMENTS_URL + commentId, {
				method: 'DELETE',
				headers: authHeaders(),
			});

			if (!response.ok) {
				throw new Error(`HTTP ${response.status}`);
			}

			setComments((prev) => prev.filter((c) => c._id !== commentId));
		} catch (err) {
			setSaveError(`Cancellazione non riuscita: ${err.message}`);
		}
	};

	// il messaggio sul token non puo' stare dentro l'effetto, altrimenti
	// scriverebbe uno stato mentre l'effetto gira e il lint lo vieta:
	// qui e' un ritorno anticipato, deciso al momento di disegnare
	if (!TOKEN) {
		return (
			<Alert variant='danger' className='mt-4'>
				Manca VITE_API_TOKEN nel file .env: aggiungilo e riavvia npm run dev.
			</Alert>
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
					<Alert variant='danger' className='mt-2'>
						Invio non riuscito: {saveError}
					</Alert>
				)}
			</Form>
			<h3 className='h6 mt-3'>Recensioni</h3>

			{isLoading && (
				<Spinner animation='border' role='status'>
					<span className='visually-hidden'>Caricamento...</span>
				</Spinner>
			)}

			{fetchError && (
				<Alert variant='danger'>Errore nel caricamento: {fetchError}</Alert>
			)}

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
									onClick={() => deleteComment(comment._id)}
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
