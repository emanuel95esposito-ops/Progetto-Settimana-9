import { useEffect, useState } from 'react';

// l'effetto che chiama la rete era copiato in quattro componenti: cambiava
// solo la funzione chiamata. Qui sta una volta sola, con i suoi tre stati.
//
// 'carica' deve essere una funzione importata in cima al file che usa
// l'hook: la sua identita' non cambia mai fra un disegno e l'altro, quindi
// puo' stare fra le dipendenze. Una funzione scritta sul posto invece e'
// nuova a ogni disegno, l'effetto riparte, e si va in loop: non passarla.
//
// Il signal e' sempre l'ultimo argomento: chi non lo accetta lo ignora,
// perche' in JavaScript gli argomenti in piu' non danno fastidio
export const useDati = (carica, argomento) => {
	const [dati, setDati] = useState(null);
	const [isLoading, setIsLoading] = useState(true);
	const [errore, setErrore] = useState(null);

	useEffect(() => {
		const controller = new AbortController();

		const chiedi = async () => {
			setIsLoading(true);
			setErrore(null);

			try {
				const risposta = await carica(argomento, controller.signal);
				if (!controller.signal.aborted) {
					setDati(risposta);
				}
			} catch (err) {
				if (err.name !== 'AbortError' && !controller.signal.aborted) {
					setErrore(err.message);
				}
			} finally {
				if (!controller.signal.aborted) {
					setIsLoading(false);
				}
			}
		};

		chiedi();

		return () => controller.abort();
	}, [carica, argomento]);

	return { dati, isLoading, errore };
};
