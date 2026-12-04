import { Component } from 'react';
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

class CommentArea extends Component {
	state = {
		comments: [],
		isLoading: false,
		fetchError: null,
		newComment: initialComment,
		isSaving: false,
		saveError: null,
	};

	controller = null;

	getComments = async () => {
		if (!TOKEN) {
			this.setState({
				fetchError:
					'manca VITE_API_TOKEN nel file .env (poi riavvia npm run dev)',
			});
			return;
		}
		this.controller?.abort();
		this.controller = new AbortController();
		const { signal } = this.controller;

		this.setState({ isLoading: true, fetchError: null });

		try {
			const response = await fetch(COMMENTS_URL + this.props.movieId, {
				headers: authHeaders(),
				signal,
			});
			if (!response.ok) {
				throw new Error(`HTTP ${response.status}`);
			}
			this.setState({ comments: await response.json() });
		} catch (err) {
			if (err.name !== 'AbortError') {
				this.setState({ fetchError: err.message });
			}
		} finally {
			if (!signal.aborted) {
				this.setState({ isLoading: false });
			}
		}
	};

	handleChange = (e) => {
		const { name, value } = e.target;
		this.setState((prevState) => ({
			newComment: {
				...prevState.newComment,
				[name]: value,
			},
		}));
	};

	handleSubmit = async (e) => {
		e.preventDefault();

		this.setState({ isSaving: true, saveError: null });

		try {
			const response = await fetch(COMMENTS_URL, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					...authHeaders(),
				},
				body: JSON.stringify({
					comment: this.state.newComment.comment,
					rate: Number(this.state.newComment.rate),
					elementId: this.props.movieId,
				}),
			});

			if (!response.ok) {
				throw new Error(`HTTP ${response.status}`);
			}

			const saved = await response.json();

			this.setState((prevState) => ({
				comments: [...prevState.comments, saved],
				newComment: initialComment,
			}));
		} catch (err) {
			this.setState({ saveError: err.message });
		} finally {
			this.setState({ isSaving: false });
		}
	};

	deleteComment = async (commentId) => {
		this.setState({ saveError: null });

		try {
			const response = await fetch(COMMENTS_URL + commentId, {
				method: 'DELETE',
				headers: authHeaders(),
			});

			if (!response.ok) {
				throw new Error(`HTTP ${response.status}`);
			}

			this.setState((prevState) => ({
				comments: prevState.comments.filter((c) => c._id !== commentId),
			}));
		} catch (err) {
			this.setState({
				saveError: `Cancellazione non riuscita: ${err.message}`,
			});
		}
	};

	componentDidMount() {
		this.getComments();
	}

	componentWillUnmount() {
		this.controller?.abort();
	}

	render() {
		const { comments, isLoading, fetchError, newComment, isSaving, saveError } =
			this.state;

		return (
			<section className='mt-4'>
				<Form onSubmit={this.handleSubmit} className='mb-3'>
					<Form.Group className='mb-2' controlId='comment'>
						<Form.Label>La tua recensione</Form.Label>
						<Form.Control
							as='textarea'
							rows={2}
							name='comment'
							value={newComment.comment}
							onChange={this.handleChange}
							required
						/>
					</Form.Group>

					<Form.Group className='mb-2' controlId='rate'>
						<Form.Label>Voto</Form.Label>
						<Form.Select
							name='rate'
							value={newComment.rate}
							onChange={this.handleChange}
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
										onClick={() => this.deleteComment(comment._id)}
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
	}
}

export default CommentArea;
