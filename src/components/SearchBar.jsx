import { Component } from 'react';
import { Form } from 'react-bootstrap';

class SearchBar extends Component {
	state = {
		testo: '',
	};

	timer = null;

	// sotto i tre caratteri OMDb risponde 'Too many results':
	// meglio tornare alle sezioni che mostrare un errore
	invia = (testo) => {
		const pulito = testo.trim();
		this.props.onSearch(pulito.length >= 3 ? pulito : '');
	};

	// ogni tasto rimanda la ricerca di 400ms: senza l'attesa partirebbe
	// una chiamata a OMDb per ogni lettera digitata
	scrivi = (evento) => {
		const testo = evento.target.value;
		this.setState({ testo });

		clearTimeout(this.timer);
		this.timer = setTimeout(() => this.invia(testo), 400);
	};

	// con Invio si cerca subito, senza aspettare il timer
	handleSubmit = (evento) => {
		evento.preventDefault();
		clearTimeout(this.timer);
		this.invia(this.state.testo);
	};

	componentWillUnmount() {
		clearTimeout(this.timer);
	}

	render() {
		return (
			<Form onSubmit={this.handleSubmit}>
				<Form.Control
					type='search'
					size='sm'
					placeholder='Cerca un titolo'
					value={this.state.testo}
					onChange={this.scrivi}
				/>
			</Form>
		);
	}
}

export default SearchBar;
