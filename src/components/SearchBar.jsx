import { useEffect, useRef, useState } from 'react';
import { Form } from 'react-bootstrap';

const SearchBar = ({ onSearch }) => {
	const [testo, setTesto] = useState('');

	// il timer non e' stato: cambiarlo non deve far ridisegnare niente, ma
	// deve sopravvivere ai ridisegni. useRef e' esattamente questo, una
	// scatola il cui contenuto resta fra un render e l'altro
	const timer = useRef(null);

	// sotto i tre caratteri OMDb risponde 'Too many results':
	// meglio tornare alle sezioni che mostrare un errore
	const invia = (valore) => {
		const pulito = valore.trim();
		onSearch(pulito.length >= 3 ? pulito : '');
	};

	// ogni tasto rimanda la ricerca di 400ms: senza l'attesa partirebbe
	// una chiamata a OMDb per ogni lettera digitata
	const scrivi = (evento) => {
		const nuovo = evento.target.value;
		setTesto(nuovo);

		clearTimeout(timer.current);
		timer.current = setTimeout(() => invia(nuovo), 400);
	};

	// con Invio si cerca subito, senza aspettare il timer
	const handleSubmit = (evento) => {
		evento.preventDefault();
		clearTimeout(timer.current);
		invia(testo);
	};

	// l'unico compito di questo effetto e' la pulizia: se la barra sparisce
	// mentre un timer e' in volo, la ricerca non deve partire nel vuoto
	useEffect(() => {
		return () => clearTimeout(timer.current);
	}, []);
	return (
		<Form onSubmit={handleSubmit}>
			<Form.Control
				type='search'
				size='sm'
				placeholder='Cerca un titolo'
				value={testo}
				onChange={scrivi}
			/>
		</Form>
	);
};

export default SearchBar;
