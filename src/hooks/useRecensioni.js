import { useEffect, useState } from 'react';
import { COMMENTS_URL, TOKEN, authHeaders } from '../data/config.js';

// lettura, scrittura e cancellazione delle recensioni di un titolo.
// Il componente che lo usa non sa piu' niente di URL, intestazioni o
// metodi HTTP: riceve le recensioni e due funzioni per cambiarle
export const useRecensioni = (movieId) => {
	const [comments, setComments] = useState([]);
	const [isLoading, setIsLoading] = useState(false);
	const [fetchError, setFetchError] = useState(null);
	const [isSaving, setIsSaving] = useState(false);
	const [saveError, setSaveError] = useState(null);

	// il controller vive dentro l'effetto: React esegue il return prima di
	// rieseguirlo, quindi la richiesta vecchia si annulla da sola
	useEffect(() => {
		if (!movieId || !TOKEN) {
			return;
		}

		const controller = new AbortController();

		const leggi = async () => {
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

		leggi();

		return () => controller.abort();
	}, [movieId]);

	// restituisce true se l'invio e' riuscito: chi chiama deve saperlo per
	// decidere se svuotare il form, e l'hook non sa niente di form
	const aggiungi = async ({ comment, rate }) => {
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
					comment,
					rate: Number(rate),
					elementId: movieId,
				}),
			});

			if (!response.ok) {
				throw new Error(`HTTP ${response.status}`);
			}

			const salvata = await response.json();
			setComments((prev) => [...prev, salvata]);
			return true;
		} catch (err) {
			setSaveError(err.message);
			return false;
		} finally {
			setIsSaving(false);
		}
	};

	const cancella = async (commentId) => {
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

	return {
		comments,
		isLoading,
		fetchError,
		isSaving,
		saveError,
		aggiungi,
		cancella,
	};
};
